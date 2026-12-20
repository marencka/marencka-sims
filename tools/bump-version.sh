#!/usr/bin/env bash
# Bumps the ?v= cache-busting token on every script and stylesheet in index.html,
# so returning visitors never mix old and new files after a deploy.
# Usage: tools/bump-version.sh [version]   (defaults to a timestamp)
set -euo pipefail
cd "$(dirname "$0")/.."
v="${1:-$(date +%Y%m%d%H%M)}"
perl -pi -e 's{((?:scripts/[\w-]+\.js|styles/[\w-]+\.css)\?v=)[\w.-]+}{${1}'"$v"'}g' index.html
echo "index.html now uses ?v=$v"
