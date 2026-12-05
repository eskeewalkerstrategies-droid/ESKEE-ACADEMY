#!/usr/bin/env bash
# Deploy the latest commit from GitHub. Run on the VPS:
#   sudo /var/www/company/eskee-academy/deploy/update.sh
# Uses the nginx override automatically when the server runs nginx on port 80.
set -euo pipefail
cd "$(dirname "$0")"
git pull --ff-only
if ss -ltn 2>/dev/null | grep -q ':80 ' && ! docker compose ps --services 2>/dev/null | grep -q '^caddy$'; then
  docker compose -f docker-compose.yml -f docker-compose.nginx.yml up -d --build app
else
  docker compose up -d --build
fi
docker image prune -f >/dev/null
docker compose ps
