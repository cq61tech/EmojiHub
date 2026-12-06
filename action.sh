#!/system/bin/sh
MOD_ID="EmojiHub"
KSU_WEBUI_PKG="io.github.a13e300.ksuwebui"
MMRL_WX_PKG="com.dergoogler.mmrl.wx"
MMRL_PKG="com.dergoogler.mmrl"
RELEASE_API="https://api.github.com/repos/5ec1cff/KsuWebUIStandalone/releases/latest"
RELEASE_PAGE="https://github.com/5ec1cff/KsuWebUIStandalone/releases/latest"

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

launch_webui() {
  if pm path "$KSU_WEBUI_PKG" >/dev/null 2>&1; then
    echo "- Launching KsuWebUI..."
    am start -n "$KSU_WEBUI_PKG/.WebUIActivity" -e id "$MOD_ID" >/dev/null 2>&1
    return 0
  fi
  if pm path "$MMRL_WX_PKG" >/dev/null 2>&1; then
    echo "- Launching WebUI X..."
    am start -n "$MMRL_WX_PKG/.ui.activity.webui.WebUIActivity" -e MOD_ID "$MOD_ID" >/dev/null 2>&1
    return 0
  fi
  if pm path "$MMRL_PKG" >/dev/null 2>&1; then
    echo "- Launching MMRL WebUI..."
    am start -n "$MMRL_PKG/.ui.activity.webui.WebUIActivity" -e MOD_ID "$MOD_ID" >/dev/null 2>&1
    return 0
  fi
  return 1
}

if launch_webui; then
  exit 0
fi

echo "- No WebUI host app detected."
echo "- Attempting to download KsuWebUIStandalone..."

CURL_BIN=$(find_curl)
TMP_APK="/data/local/tmp/KsuWebUIStandalone.apk"
rm -f "$TMP_APK"

APK_URL=""
if [ -n "$CURL_BIN" ]; then
  APK_URL=$("$CURL_BIN" -fsSL "$RELEASE_API" 2>/dev/null | grep -o '"browser_download_url": *"[^"]*\.apk"' | head -n1 | cut -d'"' -f4)
  if [ -n "$APK_URL" ]; then
    echo "- Downloading: $APK_URL"
    "$CURL_BIN" -fsSL -o "$TMP_APK" "$APK_URL"
  fi
fi

if [ -s "$TMP_APK" ]; then
  echo "- Installing KsuWebUIStandalone..."
  if pm install -r "$TMP_APK" >/dev/null 2>&1; then
    rm -f "$TMP_APK"
    echo "- Installed. Opening EmojiHub WebUI..."
    sleep 1
    am start -n "$KSU_WEBUI_PKG/.WebUIActivity" -e id "$MOD_ID" >/dev/null 2>&1
    exit 0
  else
    rm -f "$TMP_APK"
    echo "! pm install failed."
  fi
else
  echo "! Could not fetch APK directly (no TLS curl or offline)."
fi

echo "- Opening GitHub releases page in browser..."
am start -a android.intent.action.VIEW -d "$RELEASE_PAGE" >/dev/null 2>&1
echo "- Install KsuWebUIStandalone, then tap Action again."
