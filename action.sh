#!/system/bin/sh
MODDIR="${0%/*}"
DATA_DIR="/data/adb/emojihub"
MOD_ID="EmojiHub"
KSU_WEBUI_PKG="io.github.a13e300.ksuwebui"
MMRL_WX_PKG="com.dergoogler.mmrl.wx"
MMRL_PKG="com.dergoogler.mmrl"
RELEASE_API="https://api.github.com/repos/5ec1cff/KsuWebUIStandalone/releases/latest"
RELEASE_PAGE="https://github.com/5ec1cff/KsuWebUIStandalone/releases/latest"

mkdir -p "$DATA_DIR"

find_curl() {
  for p in \
    "$(command -v curl 2>/dev/null)" \
    /system/bin/curl \
    /data/adb/ksu/bin/curl \
    /data/adb/ap/bin/curl \
    /data/adb/magisk/curl \
    /data/data/com.termux/files/usr/bin/curl; do
    [ -n "$p" ] && [ -x "$p" ] && echo "$p" && return 0
  done
  return 1
}

stage_webroot() {
  if [ -f "$DATA_DIR/janitor.pid" ]; then
    kill "$(cat "$DATA_DIR/janitor.pid" 2>/dev/null)" >/dev/null 2>&1
    rm -f "$DATA_DIR/janitor.pid"
  fi
  rm -rf "$MODDIR/webroot"
  cp -a "$MODDIR/ui" "$MODDIR/webroot"
  chmod -R 0755 "$MODDIR/webroot" 2>/dev/null
}

start_janitor() {
  (
    sleep 8
    MISS=0
    TICKS=0
    while [ "$TICKS" -lt 1800 ]; do
      sleep 2
      TICKS=$((TICKS + 1))
      TOP=$(dumpsys activity activities 2>/dev/null | grep -E 'topResumedActivity|mResumedActivity|ResumedActivity' | head -n 4)
      case "$TOP" in
        *ksuwebui*|*mmrl*)
          MISS=0
          ;;
        *)
          MISS=$((MISS + 1))
          if [ "$MISS" -ge 3 ]; then
            rm -rf "$MODDIR/webroot" "$DATA_DIR/janitor.pid"
            exit 0
          fi
          ;;
      esac
    done
    rm -rf "$MODDIR/webroot" "$DATA_DIR/janitor.pid"
  ) >/dev/null 2>&1 &
  echo $! > "$DATA_DIR/janitor.pid"
}

launch_webui() {
  if pm path "$KSU_WEBUI_PKG" >/dev/null 2>&1; then
    stage_webroot
    echo "- Launching KsuWebUI..."
    am start -n "$KSU_WEBUI_PKG/.WebUIActivity" -e id "$MOD_ID" >/dev/null 2>&1
    start_janitor
    return 0
  fi
  if pm path "$MMRL_WX_PKG" >/dev/null 2>&1; then
    stage_webroot
    echo "- Launching WebUI X..."
    am start -n "$MMRL_WX_PKG/.ui.activity.webui.WebUIActivity" -e MOD_ID "$MOD_ID" >/dev/null 2>&1
    start_janitor
    return 0
  fi
  if pm path "$MMRL_PKG" >/dev/null 2>&1; then
    stage_webroot
    echo "- Launching MMRL WebUI..."
    am start -n "$MMRL_PKG/.ui.activity.webui.WebUIActivity" -e MOD_ID "$MOD_ID" >/dev/null 2>&1
    start_janitor
    return 0
  fi
  return 1
}

if launch_webui; then
  exit 0
fi

echo "- No standalone WebUI host app detected."
echo "- Downloading KsuWebUIStandalone..."

CURL_BIN=$(find_curl)
TMP_APK="/data/local/tmp/KsuWebUIStandalone.apk"
rm -f "$TMP_APK"

APK_URL=""
if [ -n "$CURL_BIN" ]; then
  APK_URL=$("$CURL_BIN" -fsSL "$RELEASE_API" 2>/dev/null | grep -o '"browser_download_url": *"[^"]*\.apk"' | head -n1 | cut -d'"' -f4)
  if [ -n "$APK_URL" ]; then
    echo "- Fetching: $APK_URL"
    "$CURL_BIN" -fsSL -o "$TMP_APK" "$APK_URL"
  fi
fi

if [ -s "$TMP_APK" ]; then
  echo "- Installing KsuWebUIStandalone..."
  if pm install -r "$TMP_APK" >/dev/null 2>&1; then
    rm -f "$TMP_APK"
    stage_webroot
    echo "- Installed. Opening EmojiHub..."
    sleep 1
    am start -n "$KSU_WEBUI_PKG/.WebUIActivity" -e id "$MOD_ID" >/dev/null 2>&1
    start_janitor
    exit 0
  else
    rm -f "$TMP_APK"
    echo "! pm install failed."
  fi
else
  echo "! Could not fetch APK automatically."
fi

echo "- Opening GitHub releases page..."
am start -a android.intent.action.VIEW -d "$RELEASE_PAGE" >/dev/null 2>&1
echo "- Install KsuWebUIStandalone, then tap Action again."
