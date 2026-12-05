#!/usr/bin/env bash
# Deploy the latest commit from GitHub. Run on the VPS:
#   sudo /opt/eskee-academy/deploy/update.sh
set -euo pipefail
cd "$(dirname "$0")"
git pull --ff-only
docker compose up -d --build
docker image prune -f >/dev/null
docker compose ps
