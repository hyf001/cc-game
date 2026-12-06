#!/usr/bin/env bash

set -Eeuo pipefail

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SSH_KEY="${SSH_KEY:-/Users/huyufei/Documents/hyf/cert/_key_47_95_205_124.pem}"
REMOTE_HOST="${REMOTE_HOST:-root@47.95.205.124}"
REMOTE_ROOT="${REMOTE_ROOT:-/opt/cc-game}"
PUBLIC_URL="${PUBLIC_URL:-https://chatq.nanbende.com/cc-game/}"
PUBLIC_DOMAIN="${PUBLIC_DOMAIN:-chatq.nanbende.com}"
PUBLIC_IP="${PUBLIC_IP:-47.95.205.124}"
BASE_PATH="${BASE_PATH:-/cc-game/}"
NGINX_SITE="${NGINX_SITE:-/etc/nginx/conf.d/chat-quant.conf}"
RELEASE_ID="$(date -u +%Y%m%d%H%M%S)-$(git -C "$PROJECT_ROOT" rev-parse --short HEAD 2>/dev/null || printf 'manual')"
ARCHIVE="${TMPDIR:-/tmp}/cc-game-${RELEASE_ID}.tar.gz"
REMOTE_ARCHIVE="/tmp/cc-game-${RELEASE_ID}.tar.gz"

cleanup() {
  rm -f "$ARCHIVE"
  ssh -i "$SSH_KEY" -o BatchMode=yes "$REMOTE_HOST" "rm -f '$REMOTE_ARCHIVE'" >/dev/null 2>&1 || true
}
trap cleanup EXIT

if [[ ! -f "$SSH_KEY" ]]; then
  printf 'SSH key not found: %s\n' "$SSH_KEY" >&2
  exit 1
fi

if [[ "$BASE_PATH" != /*/ ]]; then
  printf 'BASE_PATH must start and end with /: %s\n' "$BASE_PATH" >&2
  exit 1
fi

printf '\n[1/5] Installing dependencies\n'
cd "$PROJECT_ROOT"
if [[ "${SKIP_INSTALL:-0}" != "1" ]]; then
  npm ci
fi

printf '\n[2/5] Building for %s\n' "$BASE_PATH"
VITE_BASE_PATH="$BASE_PATH" npm run build

test -f dist/index.html
test -f dist/games/snake/index.html
test -f dist/games/ink-arena/index.html
test -f dist/games/paper-cutting/index.html
tar -C dist -czf "$ARCHIVE" .

printf '\n[3/5] Uploading release %s\n' "$RELEASE_ID"
scp -i "$SSH_KEY" -o BatchMode=yes "$ARCHIVE" "$REMOTE_HOST:$REMOTE_ARCHIVE"

printf '\n[4/5] Activating release and reloading Nginx\n'
ssh -i "$SSH_KEY" -o BatchMode=yes "$REMOTE_HOST" bash -s -- \
  "$RELEASE_ID" "$REMOTE_ROOT" "$REMOTE_ARCHIVE" "$BASE_PATH" "$NGINX_SITE" <<'REMOTE_SCRIPT'
set -Eeuo pipefail

release_id="$1"
remote_root="$2"
archive="$3"
base_path="$4"
nginx_site="$5"
release_dir="$remote_root/releases/$release_id"
snippet="/etc/nginx/snippets/cc-game.conf"
site_backup=""
previous_release=""

rollback() {
  if [[ -n "$previous_release" ]]; then
    ln -sfn "$previous_release" "$remote_root/current"
  fi
  if [[ -n "$site_backup" && -f "$site_backup" ]]; then
    cp -a "$site_backup" "$nginx_site"
  fi
}
trap 'rollback' ERR

mkdir -p "$remote_root/releases" /etc/nginx/snippets
mkdir -p "$release_dir"
tar -xzf "$archive" -C "$release_dir"
test -f "$release_dir/index.html"
test -f "$release_dir/games/snake/index.html"
test -f "$release_dir/games/ink-arena/index.html"
test -f "$release_dir/games/paper-cutting/index.html"

cat > "$snippet" <<EOF
# Managed by /opt/cc-game deployment script.
location = ${base_path%/} {
    return 301 $base_path;
}

location ^~ $base_path {
    alias $remote_root/current/;
    index index.html;
}
EOF

if ! grep -Fq "include $snippet;" "$nginx_site"; then
  if ! grep -Fq "ssl_prefer_server_ciphers off;" "$nginx_site"; then
    printf 'Unable to locate HTTPS insertion point in %s\n' "$nginx_site" >&2
    exit 1
  fi
  site_backup="${nginx_site}.bak.cc-game-${release_id}"
  cp -a "$nginx_site" "$site_backup"
  sed -i "/ssl_prefer_server_ciphers off;/a\\    include $snippet;" "$nginx_site"
fi

if [[ -L "$remote_root/current" ]]; then
  previous_release="$(readlink -f "$remote_root/current")"
fi
ln -sfn "$release_dir" "$remote_root/current"

nginx -t
systemctl reload nginx

trap - ERR
rm -f "$archive"
find "$remote_root/releases" -mindepth 1 -maxdepth 1 -type d -printf '%T@ %p\n' \
  | sort -rn \
  | tail -n +6 \
  | cut -d' ' -f2- \
  | xargs -r rm -rf
REMOTE_SCRIPT

printf '\n[5/5] Checking public URL\n'
curl --fail --silent --show-error --location --retry 3 --retry-delay 2 \
  --resolve "$PUBLIC_DOMAIN:443:$PUBLIC_IP" \
  "$PUBLIC_URL" >/dev/null

printf '\nDeployment complete: %s\n' "$PUBLIC_URL"
