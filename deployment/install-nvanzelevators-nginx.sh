#!/bin/bash
set -e

CONFIG=/tmp/nvanzelevators-nginx.conf
SITE_AVAILABLE=/etc/nginx/sites-available/nvanzelevators.conf
SITE_ENABLED=/etc/nginx/sites-enabled/nvanzelevators.conf

if [ ! -f "$CONFIG" ]; then
  echo "Missing $CONFIG"
  exit 1
fi

sudo install -m 0644 "$CONFIG" "$SITE_AVAILABLE"
sudo ln -sfn "$SITE_AVAILABLE" "$SITE_ENABLED"

if ! sudo nginx -t; then
  echo "Nginx configuration test failed."
  exit 1
fi

sudo systemctl reload nginx
echo "NVANZ nginx configuration installed and reloaded."
