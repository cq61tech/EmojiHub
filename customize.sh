SKIPUNZIP=0

API=$(getprop ro.build.version.sdk)
REL=$(getprop ro.build.version.release)
BRAND=$(getprop ro.product.brand)
MODEL=$(getprop ro.product.model)

ui_print "*******************************"
ui_print "           EmojiHub            "
ui_print "*******************************"
ui_print "- Device: $BRAND $MODEL"
ui_print "- Android: $REL (SDK $API)"

if [ -n "$API" ] && [ "$API" -lt 29 ]; then
  abort "! Android 10 (SDK 29) or newer is required."
fi

if [ -n "$API" ] && [ "$API" -gt 37 ]; then
  ui_print "! Unverified SDK $API detected, continuing anyway."
fi

rm -rf "$MODPATH/webroot" /data/adb/modules/EmojiHub/webroot

DATA_DIR="/data/adb/emojihub"
mkdir -p "$DATA_DIR/packs"

if [ -f /system/etc/font_fallback.xml ]; then
  ui_print "- Detected font_fallback.xml (Android 15+ font stack)"
  REC_METHOD="hybrid"
else
  ui_print "- Detected legacy fonts.xml stack"
  REC_METHOD="spoof"
fi

for f in SamsungColorEmoji.ttf ColorUniEmoji.ttf MiuiColorEmoji.ttf VivoColorEmoji.ttf HwColorEmoji.ttf; do
  if [ -f "/system/fonts/$f" ] || [ -f "/product/fonts/$f" ] || [ -f "/system/product/fonts/$f" ]; then
    ui_print "- Detected OEM emoji font: $f"
    REC_METHOD="oem_deep"
  fi
done

if [ ! -f "$DATA_DIR/config.env" ]; then
  cat << CFG > "$DATA_DIR/config.env"
ACTIVE_PACK='stock'
ACTIVE_PACK_NAME='System Stock'
ACTIVE_METHOD='$REC_METHOD'
GMS_BLOCK='0'
PENDING_REBOOT='0'
SAFE_MODE='0'
CFG
fi

set_perm_recursive "$MODPATH" 0 0 0755 0644
set_perm "$MODPATH/bin/emojihub.sh" 0 0 0755
set_perm "$MODPATH/action.sh" 0 0 0755
set_perm "$MODPATH/post-fs-data.sh" 0 0 0755
set_perm "$MODPATH/post-mount.sh" 0 0 0755
set_perm "$MODPATH/service.sh" 0 0 0755
set_perm "$MODPATH/uninstall.sh" 0 0 0755

# Preserve previously applied emoji pack across module updates
ACTIVE_PACK="stock"
ACTIVE_PACK_NAME="System Stock"
ACTIVE_METHOD="$REC_METHOD"
. "$DATA_DIR/config.env" 2>/dev/null
if [ "$ACTIVE_PACK" != "stock" ] && [ -f "$DATA_DIR/packs/$ACTIVE_PACK.ttf" ]; then
  ui_print "- Restoring active pack: $ACTIVE_PACK_NAME ($ACTIVE_METHOD)"
  sh "$MODPATH/bin/emojihub.sh" apply "$ACTIVE_PACK" "$ACTIVE_METHOD" "$ACTIVE_PACK_NAME" >/dev/null 2>&1
fi

ui_print "- Recommended method: $REC_METHOD"
ui_print "- Tap Action in Magisk, KernelSU, or APatch after reboot."
