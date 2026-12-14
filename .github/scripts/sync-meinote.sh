#!/usr/bin/env bash
# Mirror the meinote repository into ./meinote so it is served at castelmei.com/meinote/.
# Read-only toward meinote: this never writes to the meinote repo.
# Also keeps small redirect pages at the old castelmei.com URLs (e.g. /index_openers.html)
# so existing bookmarks land on /meinote/... on the same origin (saved browser data is kept).
set -euo pipefail
SRC="${1:?usage: sync-meinote.sh <path-to-meinote-checkout>}"
DEST="meinote"
MARK="data-meinote-redirect"

mkdir -p "$DEST"
rsync -a --delete --exclude='.git' --exclude='.github' --exclude='CNAME' "$SRC"/ "$DEST"/

stub() {   # $1 = path relative to site root
  local rel="$1" target="/meinote/$1"
  mkdir -p "$(dirname "$rel")"
  cat > "$rel" <<HTML
<!DOCTYPE html><html lang="en"><head><meta charset="utf-8" $MARK><meta name="robots" content="noindex">
<title>MeiNote has moved</title><link rel="canonical" href="$target"><meta http-equiv="refresh" content="0;url=$target">
<script>location.replace("$target"+location.search+location.hash)</script></head>
<body style="font-family:system-ui;background:#111;color:#eee;padding:24px">MeiNote has moved to <a style="color:#7fe3ff" href="$target">castelmei.com$target</a>.</body></html>
HTML
}

# Old URLs: top-level pages plus legacy/ and offline/ pages. Never overwrite a real CastelMei file.
( cd "$SRC" && ls *.html legacy/*.html offline/*.html 2>/dev/null ) | while read -r rel; do
  [ "$rel" = "index.html" ] && continue
  if [ -e "$rel" ] && ! grep -q "$MARK" "$rel"; then echo "skip (CastelMei file): $rel"; continue; fi
  stub "$rel"
done

# Remove redirect pages whose MeiNote page no longer exists.
for f in *.html legacy/*.html offline/*.html; do
  [ -f "$f" ] || continue
  grep -q "$MARK" "$f" && [ ! -e "$DEST/$f" ] && rm -f "$f" && echo "removed stale redirect: $f"
done
rmdir legacy offline 2>/dev/null || true
echo "MeiNote mirrored into /$DEST"
