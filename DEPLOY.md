# Deploy the KTS website — same Droplet as kannanware, separate container

This site runs in its own Docker container (`kts-web`), independent of `s4hana-elevate-*`,
`divine-will-web`, `keaas-global-web` and `kapplabs-web` (own image, own restarts, no shared
volumes). It is a Next.js **standalone** Node server (port 3000), not a static export, because
the enquiry form posts to `/api/enquiry`, which sends email server-side.

It shares only two things with the other sites: the public IP, and the front-door nginx (inside
kannanware's `web` container) that owns ports 80/443 and routes by domain name.

Domain: `ktsfinishingschool.com` (plus `www.`).

| Setting | Value |
| --- | --- |
| SSH destination | `root@178.128.102.157` (same Droplet as divine-will) |
| Architecture | `linux/amd64` |
| Application dir / Compose project | `/var/www/kts` / `kts` |
| Service / container | `web` / `kts-web` (listens on `3000`, no host ports) |
| Image | `kts:<40-char commit SHA>`; active alias `kts:latest` |
| Shared network | existing external network `shared_web` |
| Shared nginx Compose directory | `/var/www/s4hana-elevate/kannanwarerevamp` |
| Health endpoint | `/api/health` → `{"status":"ok","revision":"<sha>"}` |

## Configuration

Two kinds of settings, kept apart on purpose:

- **Runtime secrets** — `RESEND_API_KEY` or `SMTP_*`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`.
  They live only in `/var/www/kts/.env` on the Droplet (`chmod 600`), loaded by Compose's
  `env_file`. They are never in git, the Docker build context, or GitHub. Without them the form
  returns 503 in production. Deployment refuses to run if this file is missing.
- **Public build-time settings** — `NEXT_PUBLIC_*` (site URL, contact details, socials, feature
  flags). Pages are prerendered at build time, so these are baked into the image. CI takes them
  from GitHub Actions variables; the manual build takes them from the same `.env`.

See [`.env.example`](.env.example) for every variable.

## First-time setup (once)

### 1) Copy the project to the Droplet

```bash
ssh root@178.128.102.157
cd /var/www
git clone https://github.com/<org>/<kts-repo>.git kts
cd kts
cp .env.example .env && chmod 600 .env
nano .env        # fill in mail settings and NEXT_PUBLIC_SITE_URL=https://ktsfinishingschool.com
```

### 2) Shared Docker network

Already exists from the other sites (`docker network inspect shared_web`). Only if it doesn't:
`docker network create shared_web`.

### 3) Build and start the container

```bash
cd /var/www/kts
docker compose up -d --build --wait
docker compose ps        # kts-web should be "healthy"
```

Not reachable from the internet yet — no host port is published and no nginx route exists.

### 4) DNS

At the DNS provider for `ktsfinishingschool.com`, add `A` records for `ktsfinishingschool.com` and `www.ktsfinishingschool.com`
pointing at `178.128.102.157`. Wait for `dig ktsfinishingschool.com` to show it.

### 5) Add an HTTP-only route to the shared nginx (for the certificate challenge)

The shared proxy's config is `nginx.conf` in the kannanwarerevamp repo
(`/var/www/s4hana-elevate/kannanwarerevamp/nginx.conf` on the Droplet). Append this block,
leaving everything else alone:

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

> `X-Forwarded-For $remote_addr` (rather than `$proxy_add_x_forwarded_for` used by the other
> sites) is deliberate: the enquiry rate limiter keys on the first `X-Forwarded-For` entry, so
> nginx must overwrite any client-supplied value.

Apply it the way that proxy is normally updated (its `nginx.conf` is copied into the image, so
rebuild/redeploy kannanwarerevamp, or edit the file inside the running container), then:

```bash
cd /var/www/s4hana-elevate/kannanwarerevamp
docker compose exec web nginx -t
docker compose exec web nginx -s reload
```

Check `http://ktsfinishingschool.com` loads over plain HTTP.

### 6) Issue the SSL certificate

Reuses kannanware's `certbot` sidecar and shared `letsencrypt` / `certbot-webroot` volumes:

```bash
cd /var/www/s4hana-elevate/kannanwarerevamp
docker compose exec certbot certbot certonly --webroot -w /var/www/certbot \
  -d ktsfinishingschool.com -d www.ktsfinishingschool.com
```

### 7) Switch the nginx block to HTTPS

Replace the block from step 5 with these two (do not add the 443 block before the certificate
exists — `nginx -t` would fail and the reload would be refused for **every** site):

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

Test and reload as in step 5. Renewal is automatic: the existing certbot 12h renew loop and the
proxy's 12h nginx reload already cover every cert in the shared `letsencrypt` volume.

### 8) Verify

```bash
curl -I https://ktsfinishingschool.com
curl https://ktsfinishingschool.com/api/health
curl -I https://kannanware.com https://thedivinewill.in https://keaasglobal.com https://kapplabs.com
```

## Automatic deployment from `main` (GitHub Actions)

Workflow: [`.github/workflows/deploy-digitalocean.yml`](.github/workflows/deploy-digitalocean.yml).
Droplet script: [`scripts/deploy-droplet.sh`](scripts/deploy-droplet.sh).
Complete the first-time setup above before enabling it — the script verifies the public HTTPS
site and rolls back if it isn't reachable.

### GitHub settings

**Settings → Secrets and variables → Actions**

Secrets (same values pattern as divine-will; create a dedicated key, e.g. `github-kts-deploy`):

| Secret | Value |
| --- | --- |
| `DO_SSH_PRIVATE_KEY` | Dedicated OpenSSH private key whose public key is in `root`'s `authorized_keys` |
| `DO_SSH_KNOWN_HOSTS` | Verified host entry for `178.128.102.157` (compare the fingerprint via the DigitalOcean console) |

Variables:

| Variable | Required | Notes |
| --- | --- | --- |
| `SITE_DOMAIN` | yes | Bare domain, e.g. `example.com`; becomes `NEXT_PUBLIC_SITE_URL=https://SITE_DOMAIN` |
| `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE`, `NEXT_PUBLIC_WHATSAPP_NUMBER` | no | Each renders only when set |
| `NEXT_PUBLIC_CAMPUS_ADDRESS`, `NEXT_PUBLIC_CAMPUS_MAP_URL` | no | |
| `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_YOUTUBE_URL` | no | |
| `NEXT_PUBLIC_FEATURE_BATCH_SCHEDULING`, `NEXT_PUBLIC_FEATURE_CALENDAR_BOOKING` | no | `true` to enable |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | no | |

### What a deployment does

1. Runs the deploy-script tests, `shellcheck`, and Compose validation.
2. Builds the amd64 image on GitHub's runner with `DEPLOY_REVISION=<sha>`, tags it `kts:<sha>`.
3. Copies the compressed image, `docker-compose.production.yml` and the script to
   `/var/www/kts/releases/<sha>-<run>-<attempt>/` over strict-host-key SSH.
4. On the Droplet, under `/var/www/kts/.deploy.lock` and the shared
   `/var/lock/shared-web-proxy.lock`: checks `.env`, the network and `nginx -t`; refuses to touch
   a `kts-web` container owned by another Compose project; saves the previous image
   (`kts:rollback-<sha>`) and Compose file; installs the production Compose file; recreates only
   `web` and waits for its health check (which requires the new revision); reloads the shared
   nginx; checks `https://SITE_DOMAIN/` and that `/api/health` reports the new SHA; then writes
   `.deployed-revision`.

Any failure after replacement restores the previous image and Compose file and reloads nginx.
No `down`, `prune` or restarts of other services. Image backups are kept; remove obsolete
`kts:rollback-*` images manually when disk gets tight (the Droplet has limited free space).

### Manual source deployment (no CI)

```bash
cd /var/www/kts
git pull
docker compose up -d --build --wait
cd /var/www/s4hana-elevate/kannanwarerevamp
docker compose exec -T web nginx -t && docker compose exec -T web nginx -s reload
```

Note: after the first CI deployment, `/var/www/kts/docker-compose.yml` is the production file
(no `build:` section). For a manual build afterwards, use
`git checkout -- docker-compose.yml` first.

## Validation (local)

```bash
python3 -m unittest discover -s tests -v
bash -n scripts/deploy-droplet.sh && shellcheck scripts/deploy-droplet.sh
actionlint .github/workflows/deploy-digitalocean.yml
docker build --platform linux/amd64 --build-arg DEPLOY_REVISION=test \
  --build-arg NEXT_PUBLIC_SITE_URL=https://example.com -t kts:check .
docker run --rm -p 3000:3000 kts:check   # then: curl localhost:3000/api/health
```
