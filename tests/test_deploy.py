"""Exercise the real deployment script with isolated Docker/HTTP command doubles."""
import os
from pathlib import Path
import subprocess
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
SHA = 'a' * 40
DOMAIN = 'kts.example.com'


class DeploymentTests(unittest.TestCase):
    def scenario(self, failure='', owner='correct', env_file=True):
        with tempfile.TemporaryDirectory() as temp:
            base = Path(temp).resolve()
            app = base / 'app'
            release = app / 'releases' / f'{SHA}-123-1'
            release.mkdir(parents=True)
            (app / 'docker-compose.yml').write_text('previous configuration\n')
            (app / '.deployed-revision').write_text('previous-sha\n')
            if env_file:
                (app / '.env').write_text('ENQUIRY_TO_EMAIL=x@example.com\n')
            (release / 'docker-compose.production.yml').write_text('new configuration\n')
            (release / 'image.tar.gz').touch()
            script = (ROOT / 'scripts/deploy-droplet.sh').read_text()
            script = script.replace('/var/www/kts', str(app))
            script = script.replace('/var/lock/shared-web-proxy.lock', str(base / 'proxy.lock'))
            deploy = base / 'deploy.sh'
            deploy.write_text(script)
            commands = base / 'bin'
            commands.mkdir()
            flock = commands / 'flock'
            flock.write_text('#!/bin/sh\nexit 0\n')
            flock.chmod(0o755)
            docker = commands / 'docker'
            docker.write_text('''#!/usr/bin/env python3
import os,sys
from pathlib import Path
args=sys.argv[1:]; line=' '.join(args)
p=Path(os.environ['CASE_DIR'])
with (p/'commands').open('a') as f: f.write(line+'\\n')
if args[:1]==['inspect']:
    if '.Image' in line: print('sha256:previous')
    elif 'working_dir' in line: print(os.environ['APP_DIR'] if os.environ['OWNER']=='correct' else '/other-site')
    elif 'project"' in line: print('kts')
    elif 'service"' in line: print('web')
elif args[:2]==['image','inspect']: print('a'*40)
elif ' up ' in ' '+line+' ':
    if not (p/'up-attempted').exists():
        (p/'up-attempted').touch()
        if os.environ['FAILURE']=='health': sys.exit(1)
''')
            curl = commands / 'curl'
            curl.write_text('''#!/usr/bin/env python3
import os,sys,json
from pathlib import Path
p=Path(os.environ['CASE_DIR'])
with (p/'urls').open('a') as f: f.write(sys.argv[-1]+'\\n')
if '/api/health' in sys.argv[-1]:
    if os.environ['FAILURE']=='revision': print('wrong revision')
    else: print(json.dumps({'status':'ok','revision':'a'*40},separators=(',',':')))
elif os.environ['FAILURE']=='https':
    f=p/'https-attempted'
    if not f.exists(): f.touch(); sys.exit(1)
''')
            docker.chmod(0o755)
            curl.chmod(0o755)
            result = subprocess.run(['bash', str(deploy), str(release), SHA, DOMAIN],
                                    env={**os.environ, 'PATH': f'{commands}:'+os.environ['PATH'],
                                         'CASE_DIR': temp, 'APP_DIR': str(app),
                                         'OWNER': owner, 'FAILURE': failure},
                                    capture_output=True, text=True)
            output = result.stdout + result.stderr
            if not env_file:
                self.assertNotEqual(result.returncode, 0, output)
                self.assertIn('Missing', result.stderr)
                self.assertFalse((base / 'commands').exists(), 'docker must not run without .env')
                return
            self.assertTrue((base / 'commands').exists(), output)
            log = (base / 'commands').read_text()
            if failure or owner != 'correct':
                self.assertNotEqual(result.returncode, 0, output)
                self.assertEqual((app / 'docker-compose.yml').read_text(), 'previous configuration\n')
                self.assertEqual((app / '.deployed-revision').read_text(), 'previous-sha\n')
                if owner == 'correct':
                    self.assertIn('tag sha256:previous kts:latest', log)
                    self.assertIn('Previous deployment restored.', result.stderr)
                else:
                    self.assertNotIn('load --input', log)
                    self.assertNotIn(' up ', log)
            else:
                self.assertEqual(result.returncode, 0, output)
                self.assertEqual((app / '.deployed-revision').read_text(), SHA+'\n')
                self.assertEqual((app / 'docker-compose.yml').read_text(), 'new configuration\n')
                self.assertTrue((release / 'succeeded').exists())
                self.assertIn(f'https://{DOMAIN}/', (base / 'urls').read_text())
            self.assertNotIn('down', log)
            self.assertNotIn('prune', log)
            self.assertNotIn('restart', log)

    def test_success(self): self.scenario()
    def test_health_failure_rolls_back(self): self.scenario('health')
    def test_https_failure_rolls_back(self): self.scenario('https')
    def test_revision_mismatch_rolls_back(self): self.scenario('revision')
    def test_foreign_owner_is_refused(self): self.scenario(owner='foreign')
    def test_missing_env_file_is_refused(self): self.scenario(env_file=False)


if __name__ == '__main__':
    unittest.main()
