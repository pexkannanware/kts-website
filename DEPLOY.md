# Deploy ktsfinishingschool.com — same droplet as kannanware, separate container

This site runs in its own Docker container (`kts-web`), fully independent from the
`s4hana-elevate-*` containers, `divine-will-web`, `keaas-global-web` and `kapplabs-web` (own
image, own restarts, no shared volumes). It shares only two things with the other sites on the
droplet: the public IP, and the front-door nginx (inside kannanware's `web` container) that owns
ports 80/443 and routes by domain name.

Unlike keaasglobal (a static export served by `nginx:alpine`), this site runs the Next.js
standalone Node server on port 3000, because the enquiry form posts to `/api/enquiry`, which
sends the email server-side.

| | keaasglobal.com | ktsfinishingschool.com |
| --- | --- | --- |
| Repo | `pexkannanware/keaas-global` | `pexkannanware/kts-website` |
| App directory on droplet | `/var/www/keaasglobal` | `/var/www/kts` |
| Container / image | `keaas-global-web` / `keaas-global:<sha>` | `kts-web` / `kts:<sha>` |
| nginx upstream | `http://keaas-global-web:80` | `http://kts-web:3000` |
| Shared network / proxy | `shared_web` / `/var/www/s4hana-elevate/kannanwarerevamp` | same |

## 1) GitHub secrets (one time)

Deployment works exactly like keaasglobal: GitHub Actions builds the image and ships it to the
droplet over SSH. **Nothing needs to be cloned on the droplet.**

In the DigitalOcean Droplet console (or over SSH), signed in as `root`, create a dedicated key:

```bash
deploy_key_dir=$(mktemp -d /tmp/kts-ci-key.XXXXXX)
ssh-keygen -t ed25519 -N '' -C github-kts-deploy -f "$deploy_key_dir/key"
mkdir -p ~/.ssh && chmod 700 ~/.ssh
cat "$deploy_key_dir/key.pub" >> ~/.ssh/authorized_keys
chmod 600 ~/.ssh/authorized_keys
cat "$deploy_key_dir/key"                     # copy the whole private key, BEGIN/END lines included
ssh-keyscan -p 22 -H 178.128.102.157 2>/dev/null   # copy this output too
ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub   # fingerprint, to cross-check the line above
```

In GitHub, open **pexkannanware/kts-website → Settings → Environments → production** (create it
if missing) and add these **Environment secrets**:

| Secret | Value |
| --- | --- |
| `DO_HOST` | `178.128.102.157` |
| `DO_USER` | `root` |
| `DO_SSH_PRIVATE_KEY` | the private key printed above |
| `DO_SSH_KNOWN_HOSTS` | the `ssh-keyscan` output |

Then remove the temporary key files on the droplet (the public key stays authorised):

```bash
rm -- "$deploy_key_dir/key" "$deploy_key_dir/key.pub" && rmdir -- "$deploy_key_dir"
```

Optional variables (same as keaasglobal): `DO_SSH_PORT` (default `22`), `DO_APP_DIR` (default
`/var/www/kts`), `DO_PROXY_DIR` (default `/var/www/s4hana-elevate/kannanwarerevamp`).
Optional public site details, as environment or repository **variables**:
`NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE`, `NEXT_PUBLIC_WHATSAPP_NUMBER`,
`NEXT_PUBLIC_CAMPUS_ADDRESS`, `NEXT_PUBLIC_CAMPUS_MAP_URL`, `NEXT_PUBLIC_LINKEDIN_URL`,
`NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_YOUTUBE_URL`, `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`,
`NEXT_PUBLIC_FEATURE_BATCH_SCHEDULING`, `NEXT_PUBLIC_FEATURE_CALENDAR_BOOKING`.
Each one renders on the site only when set; changing them needs a new deployment.

## 2) First deployment — creates the container

**Actions → Deploy to DigitalOcean → Run workflow** (on `main`), or push to `main`.

This creates `/var/www/kts` and starts `kts-web` on `shared_web`. It is not reachable from the
internet yet — no host port is published and no nginx route exists. That's expected: the run
finishes green with *"No nginx route for it yet"*. Check on the droplet:

```bash
docker ps --filter name=kts-web          # STATUS should say (healthy)
```

The container must exist **before** step 5: nginx refuses to load a route whose upstream
container name doesn't resolve, which would block reloads for every site.

## 3) Enquiry email settings (on the droplet)

The site runs without this, but the enquiry form answers "couldn't send" until it is set:

```bash
cd /var/www/kts
nano .env            # see .env.example: RESEND_API_KEY or SMTP_*, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL
chmod 600 .env
docker compose up -d --no-build web      # recreate kts-web so it reads .env
```

`.env` stays on the droplet only; deployments never overwrite it.

## 4) DNS

At the registrar for `ktsfinishingschool.com`, replace the existing A records so both point at
the same droplet IP the other sites use:

- `A` record: `ktsfinishingschool.com` → `178.128.102.157`
- `A` record: `www.ktsfinishingschool.com` → `178.128.102.157`

Wait for propagation (`dig +short ktsfinishingschool.com` shows only `178.128.102.157`).

## 5) Add an HTTP-only nginx route first (needed for the cert challenge)

Edit `nginx.conf` in the kannanwarerevamp repo and append this new `server` block (don't touch
anything else in the file):

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name ktsfinishingschool.com www.ktsfinishingschool.com;

    location ^~ /.well-known/acme-challenge/ {
        root /var/www/certbot;
        try_files $uri =404;
    }

    location / {
        proxy_pass http://kts-web:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $remote_addr;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

`X-Forwarded-For $remote_addr` is deliberate: the enquiry rate limiter reads that header, so
nginx must overwrite any value a client sends.

kannanwarerevamp's `nginx.conf` is copied into its image, so deploy it the usual way (push to
its `main`), then confirm:

```bash
cd /var/www/s4hana-elevate/kannanwarerevamp
docker compose exec web nginx -t
docker compose exec web nginx -s reload
```

Check `http://ktsfinishingschool.com` loads the site over plain HTTP.

## 6) Issue the SSL certificate

Reuses the `certbot` sidecar and shared `letsencrypt`/`certbot-webroot` volumes kannanware
already has running:

```bash
cd /var/www/s4hana-elevate/kannanwarerevamp
docker compose exec certbot certbot certonly --webroot -w /var/www/certbot \
  -d ktsfinishingschool.com -d www.ktsfinishingschool.com
```

## 7) Switch the nginx block to HTTPS

Only after step 6 succeeded, replace the block from step 5 with these two blocks, and deploy
kannanwarerevamp again:

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name ktsfinishingschool.com www.ktsfinishingschool.com;

    location ^~ /.well-known/acme-challenge/ {
        root /var/www/certbot;
        try_files $uri =404;
    }

    location / {
        return 301 https://ktsfinishingschool.com$request_uri;
    }
}

server {
    listen 443 ssl;
    listen [::]:443 ssl;
    server_name ktsfinishingschool.com www.ktsfinishingschool.com;

    ssl_certificate /etc/letsencrypt/live/ktsfinishingschool.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/ktsfinishingschool.com/privkey.pem;
    ssl_session_cache shared:SSL:10m;
    ssl_session_timeout 10m;

    location / {
        proxy_pass http://kts-web:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $remote_addr;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Renewal is automatic — the existing `certbot` sidecar's 12h renew loop and `web`'s 12h nginx
reload already cover every cert in the shared `letsencrypt` volume, this one included.

## 8) Verify

```bash
curl -I https://ktsfinishingschool.com
curl https://ktsfinishingschool.com/api/health   # {"status":"ok","revision":"<commit sha>"}
curl -I https://kannanware.com                    # confirm the other sites are still fine
curl -I https://thedivinewill.in
curl -I https://keaasglobal.com
```

## Future updates

Push to `main`. GitHub Actions builds the image, transfers it, replaces only `kts-web`, waits for
its health check, reloads the shared nginx and checks `https://ktsfinishingschool.com/`. A build
failure leaves production untouched; a failure after replacement restores the previous image and
Compose file. Deployments run one at a time; the last successful commit is recorded in
`/var/www/kts/.deployed-revision`. Image tags are kept for recovery — remove old `kts:<sha>`
images when disk gets tight, and never prune images used by the other applications.

Manual alternative (needs the repo on the droplet; it is private, so clone with an authorised
GitHub account or token):

```bash
cd /var/www/kts
git pull
docker compose up -d --build
cd /var/www/s4hana-elevate/kannanwarerevamp
docker compose exec -T web nginx -t
docker compose exec -T web nginx -s reload
```
