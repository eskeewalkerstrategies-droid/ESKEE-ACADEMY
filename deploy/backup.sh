#!/usr/bin/env bash
# Copy the leads database out of the Docker volume into ./backups with a timestamp,
# keeping the last 30. Add to cron on the VPS for a nightly backup:
#   echo "0 3 * * * root /var/www/company/eskee-academy/deploy/backup.sh" > /etc/cron.d/academy-backup
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p backups
STAMP=$(date +%Y%m%d-%H%M%S)
docker compose exec -T app python - <<'PY' > "backups/leads-$STAMP.db"
import sqlite3, sys, tempfile, os
src = sqlite3.connect("/app/backend/data/leads.db")
tmp = tempfile.NamedTemporaryFile(delete=False, suffix=".db").name
dst = sqlite3.connect(tmp)
src.backup(dst)
dst.close(); src.close()
sys.stdout.buffer.write(open(tmp, "rb").read())
os.remove(tmp)
PY
ls -t backups/leads-*.db | tail -n +31 | xargs -r rm --
echo "Backup written: backups/leads-$STAMP.db"
