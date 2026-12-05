#!/usr/bin/env bash
# One-time VPS setup for Eskee Walker Academy (Ubuntu 22.04/24.04 or Debian 12).
# Run as root (or with sudo) on a fresh server:
#
#   curl -fsSL https://raw.githubusercontent.com/eskeewalkerstrategies-droid/ESKEE-ACADEMY/main/deploy/setup-vps.sh | sudo bash
#
# What it does: installs Docker, opens ports 22/80/443 with ufw, clones the repo to
# /var/www/company/eskee-academy, creates deploy/.env from the template, and starts the stack.
set -euo pipefail

REPO_URL="${REPO_URL:-https://github.com/eskeewalkerstrategies-droid/ESKEE-ACADEMY.git}"
APP_DIR="${APP_DIR:-/var/www/company/eskee-academy}"

if [ "$(id -u)" -ne 0 ]; then
  echo "Run this script as root (sudo)." >&2
  exit 1
fi

echo "==> Installing base packages"
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y -qq ca-certificates curl git ufw sqlite3 >/dev/null

if ! command -v docker >/dev/null 2>&1; then
  echo "==> Installing Docker"
  curl -fsSL https://get.docker.com | sh
fi
systemctl enable --now docker

echo "==> Firewall: allow SSH, HTTP, HTTPS"
ufw allow OpenSSH >/dev/null
ufw allow 80/tcp >/dev/null
ufw allow 443/tcp >/dev/null
ufw allow 443/udp >/dev/null
ufw --force enable >/dev/null

if [ -d "$APP_DIR/.git" ]; then
  echo "==> Repo already present at $APP_DIR, pulling latest"
  git -C "$APP_DIR" pull --ff-only
else
  echo "==> Cloning repo to $APP_DIR"
  git clone "$REPO_URL" "$APP_DIR"
fi

cd "$APP_DIR/deploy"
if [ ! -f .env ]; then
  cp .env.example .env
  sed -i "s/^ADMIN_TOKEN=.*/ADMIN_TOKEN=$(openssl rand -hex 24)/" .env
  echo
  echo "!! Edit $APP_DIR/deploy/.env and set DOMAIN and ACME_EMAIL (and SMTP_* if you want lead emails)."
  echo "   Then run:  cd $APP_DIR/deploy && docker compose up -d --build"
  echo
  exit 0
fi

echo "==> Building and starting"
docker compose up -d --build
echo
echo "Done. Check status with:  docker compose -f $APP_DIR/deploy/docker-compose.yml ps"
echo "Logs:                     docker compose -f $APP_DIR/deploy/docker-compose.yml logs -f"
