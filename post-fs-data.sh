#!/system/bin/sh
MODDIR="${0%/*}"
DATA_DIR="/data/adb/emojihub"
COUNT_FILE="$DATA_DIR/boot_count"

mkdir -p "$DATA_DIR"

COUNT=0
[ -f "$COUNT_FILE" ] && COUNT=$(cat "$COUNT_FILE" 2>/dev/null)
case "$COUNT" in
  ''|*[!0-9]*) COUNT=0 ;;
esac

COUNT=$((COUNT + 1))
echo "$COUNT" > "$COUNT_FILE"

# Bootloop safeguard: disable module if two consecutive boots fail to finish
if [ "$COUNT" -ge 3 ]; then
  touch "$MODDIR/disable"
  rm -rf "$MODDIR/system"
  echo "0" > "$COUNT_FILE"
  echo "$(date): Bootloop safeguard triggered, module disabled." >> "$DATA_DIR/last.log"
  exit 0
fi

# Clear GMS downloaded dynamic emoji overrides early if enabled
if [ -f "$DATA_DIR/config.env" ]; then
  . "$DATA_DIR/config.env"
  if [ "$GMS_BLOCK" = "1" ] && [ "$ACTIVE_PACK" != "stock" ]; then
    rm -rf /data/fonts/files/* 2>/dev/null
  fi
fi
