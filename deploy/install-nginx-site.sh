#!/usr/bin/env bash
# Shared-server install: start the app on localhost and put an nginx site + certificate in front.
# Run on the VPS as root, from this folder, after setting DOMAIN and ACME_EMAIL in .env:
#   sudo ./install-nginx-site.sh
set -euo pipefail
cd "$(dirname "$0")"
set -a; . ./.env; set +a
: "${DOMAIN:?Set DOMAIN in .env}"; : "${ACME_EMAIL:?Set ACME_EMAIL in .env}"
APP_PORT="${APP_PORT:-8010}"

echo "==> Starting app container on 127.0.0.1:$APP_PORT"
docker compose -f docker-compose.yml -f docker-compose.nginx.yml up -d --build app

# Include www.$DOMAIN only if it resolves (subdomains usually have no www).
NAMES="$DOMAIN"; CERT_ARGS=(-d "$DOMAIN")
if getent hosts "www.$DOMAIN" >/dev/null 2>&1; then NAMES="$DOMAIN www.$DOMAIN"; CERT_ARGS+=(-d "www.$DOMAIN"); fi

echo "==> Installing nginx site for $NAMES"
sed -e "s/__DOMAIN__ www.__DOMAIN__/$NAMES/" -e "s/__DOMAIN__/$DOMAIN/g" -e "s/__APP_PORT__/$APP_PORT/g" nginx-site.conf.template > /etc/nginx/sites-available/eskee-academy
ln -sf /etc/nginx/sites-available/eskee-academy /etc/nginx/sites-enabled/eskee-academy
nginx -t && systemctl reload nginx

echo "==> Requesting certificate"
certbot --nginx --non-interactive --agree-tos -m "$ACME_EMAIL" --redirect "${CERT_ARGS[@]}"
nginx -t && systemctl reload nginx
echo "==> Done: https://$DOMAIN"
