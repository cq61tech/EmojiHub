#!/system/bin/sh
MODDIR="${0%/*}"
DATA_DIR="/data/adb/emojihub"
CFG="$DATA_DIR/config.env"

mkdir -p "$DATA_DIR"

get_sysui_pid() {
  P=$(pidof com.android.systemui 2>/dev/null)
  if [ -n "$P" ]; then
    set -- $P
    echo "$1"
    return
  fi
  ps -A 2>/dev/null | while read -r _ pid _ _ _ _ _ _ name; do
    if [ "$name" = "com.android.systemui" ]; then
      echo "$pid"
      break
    fi
  done
}

# Hidden mandatory 5x SystemUI crash watchdog
(
  LAST_PID=""
  CRASH_STREAK=0
  LAST_CHANGE=0

  while true; do
    sleep 2

    ACTIVE_NOW=0
    [ -d "$MODDIR/system" ] && ACTIVE_NOW=1
    ACTIVE_METHOD="hybrid"
    GMS_BLOCK="0"
    [ -f "$CFG" ] && . "$CFG" 2>/dev/null
    [ "$GMS_BLOCK" = "1" ] && ACTIVE_NOW=1

    if [ "$ACTIVE_NOW" = "0" ]; then
      CRASH_STREAK=0
      LAST_PID=""
      continue
    fi

    CUR_PID=$(get_sysui_pid)
    [ -z "$CUR_PID" ] && continue

    NOW=$(date +%s)
    if [ -z "$LAST_PID" ]; then
      LAST_PID="$CUR_PID"
      LAST_CHANGE="$NOW"
    elif [ "$CUR_PID" != "$LAST_PID" ]; then
      DIFF=$((NOW - LAST_CHANGE))
      LAST_PID="$CUR_PID"
      LAST_CHANGE="$NOW"
      if [ "$DIFF" -le 45 ]; then
        CRASH_STREAK=$((CRASH_STREAK + 1))
      else
        CRASH_STREAK=1
      fi

      echo "$(date): SystemUI PID changed -> $CUR_PID (streak $CRASH_STREAK/5)" >> "$DATA_DIR/crash.log"

      if [ "$CRASH_STREAK" -ge 5 ]; then
        rm -rf "$MODDIR/system" /data/fonts/files/* /data/fonts/config/config.xml 2>/dev/null
        pm enable com.google.android.gms/com.google.android.gms.fonts.provider.FontsProvider >/dev/null 2>&1
        pm enable com.google.android.gms/com.google.android.gms.fonts.update.UpdateSchedulerService >/dev/null 2>&1
        cat << SAFE > "$CFG"
ACTIVE_PACK='stock'
ACTIVE_PACK_NAME='System Stock'
ACTIVE_METHOD='$ACTIVE_METHOD'
GMS_BLOCK='0'
PENDING_REBOOT='0'
SAFE_MODE='1'
SAFE
        echo "0" > "$DATA_DIR/boot_count"
        echo "$(date): SystemUI restarted 5 times consecutively. All features disabled." >> "$DATA_DIR/crash.log"
        svc power reboot || reboot
        exit 0
      fi
    else
      if [ $((NOW - LAST_CHANGE)) -gt 90 ]; then
        CRASH_STREAK=0
      fi
    fi
  done
) >/dev/null 2>&1 &

while [ "$(getprop sys.boot_completed)" != "1" ]; do
  sleep 2
done

echo "0" > "$DATA_DIR/boot_count"

if [ -f "$CFG" ]; then
  ACTIVE_PACK="stock"
  GMS_BLOCK="0"
  PENDING_REBOOT="0"
  . "$CFG" 2>/dev/null
  if [ "$PENDING_REBOOT" = "1" ]; then
    sed -i "s/^PENDING_REBOOT=.*/PENDING_REBOOT='0'/" "$CFG" 2>/dev/null
  fi
  if [ "$GMS_BLOCK" = "1" ] && [ "$ACTIVE_PACK" != "stock" ]; then
    pm disable com.google.android.gms/com.google.android.gms.fonts.provider.FontsProvider >/dev/null 2>&1
    pm disable com.google.android.gms/com.google.android.gms.fonts.update.UpdateSchedulerService >/dev/null 2>&1
    rm -rf /data/fonts/files/* /data/fonts/config/config.xml 2>/dev/null
  fi
fi
