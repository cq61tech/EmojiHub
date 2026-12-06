#!/system/bin/sh
MODDIR="${0%/*}"
DATA_DIR="/data/adb/emojihub"

while [ "$(getprop sys.boot_completed)" != "1" ]; do
  sleep 2
done

# Mark boot healthy
echo "0" > "$DATA_DIR/boot_count"

if [ -f "$DATA_DIR/config.env" ]; then
  . "$DATA_DIR/config.env"
  if [ "$PENDING_REBOOT" = "1" ]; then
    sed -i 's/^PENDING_REBOOT=.*/PENDING_REBOOT=0/' "$DATA_DIR/config.env" 2>/dev/null
  fi
  if [ "$GMS_BLOCK" = "1" ] && [ "$ACTIVE_PACK" != "stock" ]; then
    pm disable com.google.android.gms/com.google.android.gms.fonts.provider.FontsProvider >/dev/null 2>&1
    pm disable com.google.android.gms/com.google.android.gms.fonts.update.UpdateSchedulerService >/dev/null 2>&1
    rm -rf /data/fonts/files/* 2>/dev/null
  fi
fi
