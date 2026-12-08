#!/system/bin/sh
MODDIR="/data/adb/modules/EmojiHub"
[ -d "${0%/*}/.." ] && MODDIR=$(cd "${0%/*}/.." && pwd)
DATA_DIR="/data/adb/emojihub"
PACKS_DIR="$DATA_DIR/packs"
CFG="$DATA_DIR/config.env"
DL_STATE="$DATA_DIR/dl_state.env"
DL_PID="$DATA_DIR/dl.pid"
DL_HDR="$DATA_DIR/dl.hdr"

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

sh_sq() {
  printf "'%s'" "$(printf '%s' "$1" | sed "s/'/'\\\\''/g")"
}

load_cfg() {
  ACTIVE_PACK="stock"
  ACTIVE_PACK_NAME="System Stock"
  ACTIVE_METHOD="hybrid"
  GMS_BLOCK="0"
  PENDING_REBOOT="0"
  SAFE_MODE="0"
  [ -f "$CFG" ] && . "$CFG" 2>/dev/null
}

save_cfg() {
  {
    printf "ACTIVE_PACK=%s\n" "$(sh_sq "$ACTIVE_PACK")"
    printf "ACTIVE_PACK_NAME=%s\n" "$(sh_sq "$ACTIVE_PACK_NAME")"
    printf "ACTIVE_METHOD=%s\n" "$(sh_sq "$ACTIVE_METHOD")"
    printf "GMS_BLOCK=%s\n" "$(sh_sq "$GMS_BLOCK")"
    printf "PENDING_REBOOT=%s\n" "$(sh_sq "$PENDING_REBOOT")"
    printf "SAFE_MODE=%s\n" "$(sh_sq "$SAFE_MODE")"
  } > "$CFG"
}

save_dl_state() {
  {
    printf "DL_STATUS=%s\n" "$(sh_sq "$1")"
    printf "DL_PACK=%s\n" "$(sh_sq "$2")"
    printf "DL_ERR=%s\n" "$(sh_sq "$3")"
  } > "$DL_STATE"
}

verify_ttf() {
  FILE="$1"
  [ -s "$FILE" ] || return 1
  SIZE=$(wc -c < "$FILE" 2>/dev/null | tr -d ' ')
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
    /<family[^>]*lang="und-Zsye"/ && !done {
      print "    <family lang=\"und-Zsye\">"
      print "        <font weight=\"400\" style=\"normal\">EmojiHub.ttf</font>"
      print "    </family>"
      done = 1
    }
    { print }
  ' "$SRC" > "$DST.tmp"
  if [ -s "$DST.tmp" ] && grep -q '</familyset>' "$DST.tmp" && grep -q 'EmojiHub.ttf' "$DST.tmp"; then
    mv "$DST.tmp" "$DST"
    chmod 0644 "$DST"
  else
    rm -f "$DST.tmp"
  fi
}

fix_perms() {
  chown -R 0:0 "$MODDIR/system" 2>/dev/null
  find "$MODDIR/system" -type d -exec chmod 0755 {} \; 2>/dev/null
  find "$MODDIR/system" -type f -exec chmod 0644 {} \; 2>/dev/null
  if command -v chcon >/dev/null 2>&1; then
    chcon -R u:object_r:system_file:s0 "$MODDIR/system" 2>/dev/null
  fi
}

sync_metamodule() {
  for mdir in /data/adb/metamodule/mnt /data/adb/modules/meta-overlayfsx/mnt /data/adb/modules/meta-overlayfs/mnt; do
    if [ -d "$mdir" ] && { [ -d "$mdir/EmojiHub" ] || grep -q " $mdir " /proc/mounts 2>/dev/null; }; then
      mkdir -p "$mdir/EmojiHub"
      rm -rf "$mdir/EmojiHub/system"
      if [ -d "$MODDIR/system" ]; then
        cp -a "$MODDIR/system" "$mdir/EmojiHub/system" 2>/dev/null
        chown -R 0:0 "$mdir/EmojiHub/system" 2>/dev/null
        find "$mdir/EmojiHub/system" -type d -exec chmod 0755 {} \; 2>/dev/null
        find "$mdir/EmojiHub/system" -type f -exec chmod 0644 {} \; 2>/dev/null
        if command -v chcon >/dev/null 2>&1; then
          chcon -R u:object_r:system_file:s0 "$mdir/EmojiHub/system" 2>/dev/null
        fi
      fi
      break
    fi
  done
}

clean_gms_emoji_cache() {
  rm -rf /data/fonts/files/* \
         /data/fonts/config/config.xml \
         /data/data/com.google.android.gms/files/fonts/opentype/*Emoji* \
         /data/data/com.google.android.gms/files/fonts/opentype/*emoji* \
         /data/data/com.google.android.inputmethod.latin/cache/emoji* \
         /data/data/com.google.android.inputmethod.latin/files/emoji* 2>/dev/null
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

  SUSFS_UMOUNT="false"
  if [ -f /data/adb/susfs4ksu/config.sh ] && grep -q '^auto_try_umount=1' /data/adb/susfs4ksu/config.sh 2>/dev/null; then
    SUSFS_UMOUNT="true"
  fi

  MOUNTED="false"
  if [ "$ACTIVE_PACK" != "stock" ] && [ -f "$MODDIR/system/fonts/NotoColorEmoji.ttf" ] && [ -f /system/fonts/NotoColorEmoji.ttf ]; then
    m_sz=$(wc -c < "$MODDIR/system/fonts/NotoColorEmoji.ttf" 2>/dev/null | tr -d ' ')
    s_sz=$(wc -c < /system/fonts/NotoColorEmoji.ttf 2>/dev/null | tr -d ' ')
    [ -n "$m_sz" ] && [ "$m_sz" = "$s_sz" ] && MOUNTED="true"
  fi

  OEM_JSON=""
  for item in $(detect_oem_fonts); do
    [ -n "$OEM_JSON" ] && OEM_JSON="$OEM_JSON,"
    OEM_JSON="$OEM_JSON\"$(json_escape "$item")\""
  done

  LOCAL_JSON=""
  for f in "$PACKS_DIR"/*.ttf; do
    [ -f "$f" ] || continue
    bn=$(basename "$f" .ttf)
    sz=$(wc -c < "$f" 2>/dev/null | tr -d ' ')
    [ -n "$LOCAL_JSON" ] && LOCAL_JSON="$LOCAL_JSON,"
    LOCAL_JSON="$LOCAL_JSON{\"id\":\"$(json_escape "$bn")\",\"size\":${sz:-0}}"
  done

  printf '{"sdk":%s,"android":"%s","device":"%s %s","root":"%s","recommended":"%s","active_pack":"%s","active_pack_name":"%s","active_method":"%s","gms_block":%s,"pending_reboot":%s,"safe_mode":%s,"mounted":%s,"susfs_umount":%s,"has_font_fallback":%s,"oem_fonts":[%s],"installed_packs":[%s]}\n' \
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
    "$MOUNTED" \
    "$SUSFS_UMOUNT" \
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
      cp "$TTF" "$MODDIR/system/fonts/NotoColorEmoji.ttf"
      clean_gms_emoji_cache
      ;;
    spoof)
      cp "$TTF" "$MODDIR/system/fonts/NotoColorEmoji.ttf"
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
      clean_gms_emoji_cache
      ;;
    oem_deep)
      cp "$TTF" "$MODDIR/system/fonts/NotoColorEmoji.ttf"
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
      GMS_BLOCK="1"
      pm disable com.google.android.gms/com.google.android.gms.fonts.provider.FontsProvider >/dev/null 2>&1
      pm disable com.google.android.gms/com.google.android.gms.fonts.update.UpdateSchedulerService >/dev/null 2>&1
      clean_gms_emoji_cache
      ;;
    *)
      echo "ERR:Unknown method $METHOD"
      exit 1
      ;;
  esac

  fix_perms
  sync_metamodule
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
  rm -rf "$MODDIR/system" 2>/dev/null
  sync_metamodule
  clean_gms_emoji_cache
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
    clean_gms_emoji_cache
  else
    GMS_BLOCK="0"
    pm enable com.google.android.gms/com.google.android.gms.fonts.provider.FontsProvider >/dev/null 2>&1
    pm enable com.google.android.gms/com.google.android.gms.fonts.update.UpdateSchedulerService >/dev/null 2>&1
  fi
  save_cfg
  echo "OK:GMS anti-revert set to $GMS_BLOCK"
}

cmd_clear_cache() {
  clean_gms_emoji_cache
  rm -rf /data/data/com.facebook.katana/app_ras_blobs/FacebookEmoji.ttf 2>/dev/null
  rm -rf /data/data/com.facebook.orca/app_ras_blobs/FacebookEmoji.ttf 2>/dev/null
  am force-stop com.google.android.inputmethod.latin >/dev/null 2>&1
  echo "OK:Cleared Gboard, Meta, and GMS font caches."
}

cmd_download_cancel() {
  if [ -f "$DL_PID" ]; then
    P=$(cat "$DL_PID" 2>/dev/null)
    [ -n "$P" ] && kill "$P" >/dev/null 2>&1
    rm -f "$DL_PID"
  fi
  rm -f "$PACKS_DIR"/*.part "$DL_HDR"
  save_dl_state "idle" "" ""
  echo "OK:Cancelled"
}

cmd_download_start() {
  PACK_ID="$1"
  URL="$2"
  OUT="$PACKS_DIR/$PACK_ID.ttf"
  TMP="$PACKS_DIR/$PACK_ID.ttf.part"

  if [ -f "$DL_PID" ]; then
    OLD=$(cat "$DL_PID" 2>/dev/null)
    [ -n "$OLD" ] && kill "$OLD" >/dev/null 2>&1
    rm -f "$DL_PID"
  fi
  rm -f "$TMP" "$DL_HDR"

  CURL_BIN=$(find_curl)
  if [ -z "$CURL_BIN" ] && ! command -v wget >/dev/null 2>&1; then
    save_dl_state "error" "$PACK_ID" "No curl or wget found"
    echo "ERR:NO_DOWNLOADER"
    exit 2
  fi

  save_dl_state "downloading" "$PACK_ID" ""

  (
    if [ -n "$CURL_BIN" ]; then
      "$CURL_BIN" -fsSL --retry 2 -D "$DL_HDR" -o "$TMP" "$URL" &
      CPID=$!
      echo "$CPID" > "$DL_PID"
      wait "$CPID"
      RC=$?
    else
      wget -qO "$TMP" "$URL" &
      CPID=$!
      echo "$CPID" > "$DL_PID"
      wait "$CPID"
      RC=$?
    fi
    rm -f "$DL_PID"

    DL_STATUS=""
    [ -f "$DL_STATE" ] && . "$DL_STATE" 2>/dev/null
    [ "$DL_STATUS" = "idle" ] && rm -f "$TMP" "$DL_HDR" && exit 0

    if [ "$RC" -ne 0 ]; then
      rm -f "$TMP" "$DL_HDR"
      save_dl_state "error" "$PACK_ID" "Network download failed (code $RC)"
      exit 1
    fi

    if ! verify_ttf "$TMP"; then
      rm -f "$TMP" "$DL_HDR"
      save_dl_state "error" "$PACK_ID" "Invalid or corrupt TTF file"
      exit 1
    fi

    mv "$TMP" "$OUT"
    chmod 0644 "$OUT"
    rm -f "$DL_HDR"
    save_dl_state "done" "$PACK_ID" ""
  ) </dev/null >/dev/null 2>&1 &

  echo "OK:STARTED"
}

cmd_download_progress() {
  DL_STATUS="idle"
  DL_PACK=""
  DL_ERR=""
  [ -f "$DL_STATE" ] && . "$DL_STATE" 2>/dev/null

  DL_BYTES=0
  TOTAL=0
  PCT=0

  if [ "$DL_STATUS" = "downloading" ] && [ -n "$DL_PACK" ]; then
    TMP="$PACKS_DIR/$DL_PACK.ttf.part"
    if [ -f "$TMP" ]; then
      DL_BYTES=$(wc -c < "$TMP" 2>/dev/null | tr -d ' ')
      case "$DL_BYTES" in ''|*[!0-9]*) DL_BYTES=0 ;; esac
    fi
    if [ -f "$DL_HDR" ]; then
      TOTAL=$(tr -d '\r' < "$DL_HDR" 2>/dev/null | grep -i '^content-length:' | tail -n 1 | sed 's/^[^:]*:[[:space:]]*//')
      case "$TOTAL" in ''|*[!0-9]*) TOTAL=0 ;; esac
    fi
    if [ "$TOTAL" -gt 0 ]; then
      if [ "$TOTAL" -ge 1024 ]; then PCT=$(( (DL_BYTES / 1024) * 100 / (TOTAL / 1024) )); else PCT=$((DL_BYTES * 100 / TOTAL)); fi; [ "$PCT" -lt 0 ] && PCT=0
      [ "$PCT" -gt 99 ] && PCT=99
    fi
  elif [ "$DL_STATUS" = "done" ]; then
    PCT=100
  fi

  printf '{"state":"%s","pack":"%s","downloaded":%s,"total":%s,"percent":%s,"error":"%s"}\n' \
    "$(json_escape "$DL_STATUS")" \
    "$(json_escape "$DL_PACK")" \
    "$DL_BYTES" \
    "$TOTAL" \
    "$PCT" \
    "$(json_escape "$DL_ERR")"
}

cmd_scan_downloads() {
  OUT=""
  for dir in /sdcard/Download /storage/emulated/0/Download; do
    [ -d "$dir" ] || continue
    for f in "$dir"/*.ttf "$dir"/*.TTF; do
      [ -f "$f" ] || continue
      bn=$(basename "$f")
      sz=$(wc -c < "$f" 2>/dev/null | tr -d ' ')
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
  download_start) cmd_download_start "$2" "$3" ;;
  download_progress) cmd_download_progress ;;
  download_cancel) cmd_download_cancel ;;
  scan_downloads) cmd_scan_downloads ;;
  import) cmd_import "$2" ;;
  delete_pack) cmd_delete_pack "$2" ;;
  reboot) svc power reboot || reboot ;;
  *) echo "ERR:Unknown command" ; exit 1 ;;
esac
