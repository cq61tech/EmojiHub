#!/system/bin/sh
MODDIR="${0%/*}"
DATA_DIR="/data/adb/emojihub"
COUNT_FILE="$DATA_DIR/boot_count"

mkdir -p "$DATA_DIR"
rm -rf "$MODDIR/webroot" "$DATA_DIR/janitor.pid"

COUNT=0
[ -f "$COUNT_FILE" ] && COUNT=$(cat "$COUNT_FILE" 2>/dev/null)
case "$COUNT" in
  ''|*[!0-9]*) COUNT=0 ;;
esac

COUNT=$((COUNT + 1))
echo "$COUNT" > "$COUNT_FILE"

# Early bootloop safeguard (never disables Action/WebUI access)
if [ "$COUNT" -ge 3 ]; then
  rm -rf "$MODDIR/system"
  echo "0" > "$COUNT_FILE"
  ACTIVE_METHOD="hybrid"
  [ -f "$DATA_DIR/config.env" ] && . "$DATA_DIR/config.env"
  cat << SAFE > "$DATA_DIR/config.env"
ACTIVE_PACK=stock
ACTIVE_PACK_NAME=System Stock
ACTIVE_METHOD=$ACTIVE_METHOD
GMS_BLOCK=0
PENDING_REBOOT=0
SAFE_MODE=1
SAFE
  echo "$(date): Bootloop safeguard triggered. All EmojiHub features disabled." >> "$DATA_DIR/crash.log"
  exit 0
fi

if [ -f "$DATA_DIR/config.env" ]; then
  . "$DATA_DIR/config.env"
  if [ "$GMS_BLOCK" = "1" ] && [ "$ACTIVE_PACK" != "stock" ]; then
    rm -rf /data/fonts/files/* 2>/dev/null
  fi
fi
