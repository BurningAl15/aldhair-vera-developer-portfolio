#!/bin/sh
set -eu
cd "$(dirname "$0")"
case "${1:-}" in
  -h|--help) echo "Build an isolated preview. No version changes or publishing."; exit 0 ;;
esac
export NEXT_TELEMETRY_DISABLED=1
stage=$(mktemp -d "${TMPDIR:-/tmp}/preview-XXXXXXXX")
echo "$stage"
rsync -a --exclude=.git --exclude='.env*' --exclude='.vercel' --exclude=.next --exclude=out --exclude=dist --exclude=node_modules --exclude='*.tsbuildinfo' ./ "$stage/"
cp -cR node_modules "$stage/"
cd "$stage"
npm run build
