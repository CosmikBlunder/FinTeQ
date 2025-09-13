#!/usr/bin/env bash
# Deploy to DigitalOcean App Platform using doctl
# Requirements: doctl installed and authenticated, DO API token in env var $DIGITALOCEAN_ACCESS_TOKEN

if [ -z "$DIGITALOCEAN_ACCESS_TOKEN" ]; then
  echo "Please set DIGITALOCEAN_ACCESS_TOKEN environment variable"
  exit 1
fi

if ! command -v doctl >/dev/null 2>&1; then
  echo "doctl not installed. Visit https://docs.digitalocean.com/reference/doctl/ to install."
  exit 1
fi

doctl auth init -t "$DIGITALOCEAN_ACCESS_TOKEN"
doctl apps create --spec app_spec.yaml
