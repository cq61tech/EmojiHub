#!/system/bin/sh
MODDIR="/data/adb/modules/EmojiHub"
[ -d "${0%/*}/.." ] && MODDIR=$(cd "${0%/*}/.." && pwd)
DATA_DIR="/data/adb/emojihub"
PACKS_DIR="$DATA_DIR/packs"
CFG="$DATA_DIR/config.env"

mkdir -p "$PACKS_DIR"

BB=""
for p in /data/adb/ksu/bin/busybox /data/adb/ap/bin/busybox /data/adb/magisk/busybox "$(command -v busybox 2>/dev/null)"; do
  [ -n "$p" ] && [ -x "$p" ] && BB="$p" && break
done

run_awk() {
  if [ -n "$BB" ]; then
    "$BB" awk "$@"
  else
    awk "$@"
  fi
}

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

json_escape() {
  printf '%s' "$1" | sed 's/\\/\\\\/g; s/"/\\"/g; s/	/\\t/g' | tr -d '\r\n'
}

load_cfg() {
  ACTIVE_PACK="stock"
  ACTIVE_PACK_NAME="System Stock"
  ACTIVE_METHOD="hybrid"
  GMS_BLOCK="0"
  PENDING_REBOOT="0"
  SAFE_MODE="0"
  [ -f "$CFG" ] && . "$CFG"
}

save_cfg() {
  cat << CFG > "$CFG"
ACTIVE_PACK=$ACTIVE_PACK
ACTIVE_PACK_NAME=$ACTIVE_PACK_NAME
ACTIVE_METHOD=$ACTIVE_METHOD
GMS_BLOCK=$GMS_BLOCK
PENDING_REBOOT=$PENDING_REBOOT
SAFE_MODE=$SAFE_MODE
CFG
}

verify_ttf() {
  FILE="$1"
  [ -s "$FILE" ] || return 1
  SIZE=$(wc -c < "$FILE" 2>/dev/null)
  [ -z "$SIZE" ] && return 1
  [ "$SIZE" -lt 65536 ] && return 1
  if [ -n "$BB" ]; then
    MAGIC=$("$BB" hexdump -n 4 -e '4/1 "%02x"' "$FILE" 2>/dev/null)
  else
    MAGIC=$(od -An -tx1 -N4 "$FILE" 2>/dev/null | tr -d ' \n')
  fi
  case "$MAGIC" in
    00010000|4f54544f|74727565|74746366) return 0 ;;
    *) return 1 ;;
  esac
}

detect_oem_fonts() {
  for f in SamsungColorEmoji.ttf ColorUniEmoji.ttf MiuiColorEmoji.ttf VivoColorEmoji.ttf HwColorEmoji.ttf; do
    if [ -f "/system/fonts/$f" ]; then
      echo "system:$f"
    elif [ -f "/product/fonts/$f" ] || [ -f "/system/product/fonts/$f" ]; then
      echo "product:$f"
    fi
  done
}

detect_recommended_method() {
  API=$(getprop ro.build.version.sdk)
  OEM=$(detect_oem_fonts)
  if [ -n "$OEM" ]; then
    echo "oem_deep"
  elif [ -f /system/etc/font_fallback.xml ] || [ "${API:-0}" -ge 35 ]; then
    echo "hybrid"
  else
    echo "spoof"
  fi
}

detect_root_mgr() {
  if [ -d /data/adb/ksu ]; then
    echo "KernelSU"
  elif [ -d /data/adb/ap ]; then
    echo "APatch"
  elif [ -d /data/adb/magisk ]; then
    echo "Magisk"
  else
    echo "Root"
  fi
}

patch_xml_prepend() {
  SRC="$1"
  DST="$2"
  [ -f "$SRC" ] || return 0
  mkdir -p "$(dirname "$DST")"
  run_awk '
    /<font[^>]*>(NotoColorEmoji|SamsungColorEmoji|ColorUniEmoji|MiuiColorEmoji|VivoColorEmoji|HwColorEmoji)\.ttf<\/font>/ && !done {
      print "        <font weight=\"400\" style=\"normal\">EmojiHub.ttf</font>"
      done = 1
    }
    { print }
  ' "$SRC" > "$DST"
  chmod 0644 "$DST"
}

patch_xml_replace() {
  SRC="$1"
  DST="$2"
  [ -f "$SRC" ] || return 0
  mkdir -p "$(dirname "$DST")"
  sed -E 's/(NotoColorEmoji|SamsungColorEmoji|ColorUniEmoji|MiuiColorEmoji|VivoColorEmoji|HwColorEmoji)\.ttf/EmojiHub.ttf/g' "$SRC" > "$DST"
  chmod 0644 "$DST"
}

fix_perms() {
  find "$MODDIR/system" -type d -exec chmod 0755 {} \; 2>/dev/null
  find "$MODDIR/system" -type f -exec chmod 0644 {} \; 2>/dev/null
  if command -v chcon >/dev/null 2>&1; then
    chcon -R u:object_r:system_file:s0 "$MODDIR/system" 2>/dev/null
  fi
}

cmd_status() {
  load_cfg
  API=$(getprop ro.build.version.sdk)
  REL=$(getprop ro.build.version.release)
  MODEL=$(getprop ro.product.model)
  BRAND=$(getprop ro.product.brand)
  ROOT_MGR=$(detect_root_mgr)
  REC=$(detect_recommended_method)
  HAS_FB="false"
  [ -f /system/etc/font_fallback.xml ] && HAS_FB="true"

  OEM_JSON=""
  for item in $(detect_oem_fonts); do
    [ -n "$OEM_JSON" ] && OEM_JSON="$OEM_JSON,"
    OEM_JSON="$OEM_JSON\"$(json_escape "$item")\""
  done

  LOCAL_JSON=""
  for f in "$PACKS_DIR"/*.ttf; do
    [ -f "$f" ] || continue
    bn=$(basename "$f" .ttf)
    sz=$(wc -c < "$f" 2>/dev/null)
    [ -n "$LOCAL_JSON" ] && LOCAL_JSON="$LOCAL_JSON,"
    LOCAL_JSON="$LOCAL_JSON{\"id\":\"$(json_escape "$bn")\",\"size\":${sz:-0}}"
  done

  printf '{"sdk":%s,"android":"%s","device":"%s %s","root":"%s","recommended":"%s","active_pack":"%s","active_pack_name":"%s","active_method":"%s","gms_block":%s,"pending_reboot":%s,"safe_mode":%s,"has_font_fallback":%s,"oem_fonts":[%s],"installed_packs":[%s]}\n' \
    "${API:-0}" \
    "$(json_escape "$REL")" \
    "$(json_escape "$BRAND")" \
    "$(json_escape "$MODEL")" \
    "$(json_escape "$ROOT_MGR")" \
    "$(json_escape "$REC")" \
    "$(json_escape "$ACTIVE_PACK")" \
    "$(json_escape "$ACTIVE_PACK_NAME")" \
    "$(json_escape "$ACTIVE_METHOD")" \
    "$([ "$GMS_BLOCK" = "1" ] && echo true || echo false)" \
    "$([ "$PENDING_REBOOT" = "1" ] && echo true || echo false)" \
    "$([ "$SAFE_MODE" = "1" ] && echo true || echo false)" \
    "$HAS_FB" \
    "$OEM_JSON" \
    "$LOCAL_JSON"
}

cmd_apply() {
  PACK_ID="$1"
  METHOD="$2"
  PACK_NAME="${3:-$PACK_ID}"
  TTF="$PACKS_DIR/$PACK_ID.ttf"

  if [ ! -f "$TTF" ]; then
    echo "ERR:Pack not downloaded ($PACK_ID)"
    exit 1
  fi
  if ! verify_ttf "$TTF"; then
    echo "ERR:Invalid or corrupt TTF file"
    exit 1
  fi

  load_cfg
  rm -rf "$MODDIR/system"
  mkdir -p "$MODDIR/system/fonts"

  case "$METHOD" in
    hybrid)
      cp "$TTF" "$MODDIR/system/fonts/EmojiHub.ttf"
      cp "$TTF" "$MODDIR/system/fonts/NotoColorEmoji.ttf"
      [ -f /system/fonts/NotoColorEmojiFlags.ttf ] && cp "$TTF" "$MODDIR/system/fonts/NotoColorEmojiFlags.ttf"
      patch_xml_prepend /system/etc/font_fallback.xml "$MODDIR/system/etc/font_fallback.xml"
      patch_xml_prepend /system/etc/fonts.xml "$MODDIR/system/etc/fonts.xml"
      ;;
    spoof)
      cp "$TTF" "$MODDIR/system/fonts/NotoColorEmoji.ttf"
      [ -f /system/fonts/NotoColorEmojiFlags.ttf ] && cp "$TTF" "$MODDIR/system/fonts/NotoColorEmojiFlags.ttf"
      for item in $(detect_oem_fonts); do
        part="${item%%:*}"
        fname="${item#*:}"
        if [ "$part" = "product" ]; then
          mkdir -p "$MODDIR/system/product/fonts"
          cp "$TTF" "$MODDIR/system/product/fonts/$fname"
        else
          cp "$TTF" "$MODDIR/system/fonts/$fname"
        fi
      done
      ;;
    prepend)
      cp "$TTF" "$MODDIR/system/fonts/EmojiHub.ttf"
      patch_xml_prepend /system/etc/font_fallback.xml "$MODDIR/system/etc/font_fallback.xml"
      patch_xml_prepend /system/etc/fonts.xml "$MODDIR/system/etc/fonts.xml"
      ;;
    oem_deep)
      cp "$TTF" "$MODDIR/system/fonts/EmojiHub.ttf"
      cp "$TTF" "$MODDIR/system/fonts/NotoColorEmoji.ttf"
      [ -f /system/fonts/NotoColorEmojiFlags.ttf ] && cp "$TTF" "$MODDIR/system/fonts/NotoColorEmojiFlags.ttf"
      for item in $(detect_oem_fonts); do
        part="${item%%:*}"
        fname="${item#*:}"
        if [ "$part" = "product" ]; then
          mkdir -p "$MODDIR/system/product/fonts"
          cp "$TTF" "$MODDIR/system/product/fonts/$fname"
        else
          cp "$TTF" "$MODDIR/system/fonts/$fname"
        fi
      done
      patch_xml_replace /system/etc/font_fallback.xml "$MODDIR/system/etc/font_fallback.xml"
      patch_xml_replace /system/etc/fonts.xml "$MODDIR/system/etc/fonts.xml"
      GMS_BLOCK="1"
      pm disable com.google.android.gms/com.google.android.gms.fonts.provider.FontsProvider >/dev/null 2>&1
      pm disable com.google.android.gms/com.google.android.gms.fonts.update.UpdateSchedulerService >/dev/null 2>&1
      rm -rf /data/fonts/files/* 2>/dev/null
      ;;
    *)
      echo "ERR:Unknown method $METHOD"
      exit 1
      ;;
  esac

  fix_perms
  ACTIVE_PACK="$PACK_ID"
  ACTIVE_PACK_NAME="$PACK_NAME"
  ACTIVE_METHOD="$METHOD"
  PENDING_REBOOT="1"
  SAFE_MODE="0"
  save_cfg
  echo "OK:Applied $PACK_NAME via $METHOD. Reboot to take effect."
}

cmd_revert() {
  load_cfg
  rm -rf "$MODDIR/system"
  ACTIVE_PACK="stock"
  ACTIVE_PACK_NAME="System Stock"
  PENDING_REBOOT="1"
  SAFE_MODE="0"
  save_cfg
  echo "OK:Reverted to system stock emojis. Reboot to take effect."
}

cmd_clear_safe_mode() {
  load_cfg
  SAFE_MODE="0"
  save_cfg
  echo "OK:Cleared recovery notice."
}

cmd_toggle_gms() {
  VAL="$1"
  load_cfg
  if [ "$VAL" = "1" ]; then
    GMS_BLOCK="1"
    pm disable com.google.android.gms/com.google.android.gms.fonts.provider.FontsProvider >/dev/null 2>&1
    pm disable com.google.android.gms/com.google.android.gms.fonts.update.UpdateSchedulerService >/dev/null 2>&1
    rm -rf /data/fonts/files/* 2>/dev/null
  else
    GMS_BLOCK="0"
    pm enable com.google.android.gms/com.google.android.gms.fonts.provider.FontsProvider >/dev/null 2>&1
    pm enable com.google.android.gms/com.google.android.gms.fonts.update.UpdateSchedulerService >/dev/null 2>&1
  fi
  save_cfg
  echo "OK:GMS anti-revert set to $GMS_BLOCK"
}

cmd_clear_cache() {
  rm -rf /data/data/com.google.android.inputmethod.latin/cache/emoji* 2>/dev/null
  rm -rf /data/data/com.google.android.inputmethod.latin/files/emoji* 2>/dev/null
  rm -rf /data/data/com.facebook.katana/app_ras_blobs/FacebookEmoji.ttf 2>/dev/null
  rm -rf /data/data/com.facebook.orca/app_ras_blobs/FacebookEmoji.ttf 2>/dev/null
  rm -rf /data/fonts/files/* 2>/dev/null
  am force-stop com.google.android.inputmethod.latin >/dev/null 2>&1
  echo "OK:Cleared Gboard, Meta, and GMS font caches."
}

cmd_download() {
  PACK_ID="$1"
  URL="$2"
  OUT="$PACKS_DIR/$PACK_ID.ttf"
  TMP="$PACKS_DIR/$PACK_ID.ttf.part"
  rm -f "$TMP"

  CURL_BIN=$(find_curl)
  if [ -n "$CURL_BIN" ]; then
    "$CURL_BIN" -fsSL --retry 2 -o "$TMP" "$URL"
  elif command -v wget >/dev/null 2>&1; then
    wget -qO "$TMP" "$URL"
  else
    echo "ERR:NO_DOWNLOADER"
    exit 2
  fi

  if ! verify_ttf "$TMP"; then
    rm -f "$TMP"
    echo "ERR:Download failed or invalid TTF file"
    exit 1
  fi
  mv "$TMP" "$OUT"
  chmod 0644 "$OUT"
  echo "OK:Downloaded $PACK_ID"
}

cmd_scan_downloads() {
  OUT=""
  for dir in /sdcard/Download /storage/emulated/0/Download; do
    [ -d "$dir" ] || continue
    for f in "$dir"/*.ttf "$dir"/*.TTF; do
      [ -f "$f" ] || continue
      bn=$(basename "$f")
      sz=$(wc -c < "$f" 2>/dev/null)
      [ -n "$OUT" ] && OUT="$OUT,"
      OUT="$OUT{\"name\":\"$(json_escape "$bn")\",\"path\":\"$(json_escape "$f")\",\"size\":${sz:-0}}"
    done
    break
  done
  printf '[%s]\n' "$OUT"
}

cmd_import() {
  SRC="$1"
  if [ ! -f "$SRC" ]; then
    echo "ERR:File not found"
    exit 1
  fi
  if ! verify_ttf "$SRC"; then
    echo "ERR:File is not a valid TTF/OTF font"
    exit 1
  fi
  RAW=$(basename "$SRC")
  ID=$(printf '%s' "${RAW%.*}" | tr '[:upper:]' '[:lower:]' | sed 's/[^a-z0-9_-]/_/g')
  [ -z "$ID" ] && ID="custom_$(date +%s)"
  cp "$SRC" "$PACKS_DIR/$ID.ttf"
  chmod 0644 "$PACKS_DIR/$ID.ttf"
  echo "OK:$ID"
}

cmd_delete_pack() {
  PACK_ID="$1"
  rm -f "$PACKS_DIR/$PACK_ID.ttf"
  echo "OK:Deleted $PACK_ID"
}

case "$1" in
  status) cmd_status ;;
  apply) cmd_apply "$2" "$3" "$4" ;;
  revert) cmd_revert ;;
  clear_safe_mode) cmd_clear_safe_mode ;;
  toggle_gms) cmd_toggle_gms "$2" ;;
  clear_cache) cmd_clear_cache ;;
  download) cmd_download "$2" "$3" ;;
  scan_downloads) cmd_scan_downloads ;;
  import) cmd_import "$2" ;;
  delete_pack) cmd_delete_pack "$2" ;;
  reboot) svc power reboot || reboot ;;
  *) echo "ERR:Unknown command" ; exit 1 ;;
esac
