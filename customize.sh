#!/system/bin/sh

print_ascii() {
  while IFS= read -r line; do
    ui_print "$line"
  done
}

ui_print " "
print_ascii << 'EOF_B1'
 _____                _ _ _   _       _     
|  ___|              (_|_) | | |     | |    
| |__ _ __ ___   ___  _ _| |_| |_   _| |__  
|  __| '_ ` _ \ / _ \| | |  _  | | | | '_ \ 
| |__| | | | | | (_) | | | | | | |_| | |_) |
\____/_| |_| |_|\___/| |_\_| |_/\__,_|_.__/ 
                    _/ |                    
                   |__/                     
EOF_B1

ui_print " "
print_ascii << 'EOF_B2'
______                    ____  __  _            _     
| ___ \                  / ___|/  || |          | |    
| |_/ /_   _    ___ __ _/ /___ `| || |_ ___  ___| |__  
| ___ \ | | |  / __/ _` | ___ \ | || __/ _ \/ __| '_ \ 
| |_/ / |_| | | (_| (_| | \_/ |_| || ||  __/ (__| | | |
\____/ \__, |  \___\__, \_____/\___/\__\___|\___|_| |_|
        __/ |         | |                              
       |___/          |_|                              
EOF_B2
ui_print " "

sleep 2

API=$(getprop ro.build.version.sdk)
REL=$(getprop ro.build.version.release)
MODEL=$(getprop ro.product.model)

ui_print "- Checking device & environment..."
[ -n "$API" ] && [ "$API" -lt 29 ] && abort "! Android 10 (SDK 29) or higher is required."

if [ -d /data/adb/ksu ]; then
  ROOT_MGR="KernelSU"
elif [ -d /data/adb/ap ]; then
  ROOT_MGR="APatch"
elif [ -d /data/adb/magisk ]; then
  ROOT_MGR="Magisk"
else
  ROOT_MGR="Root"
fi

FONT_STACK="fonts.xml"
[ -f /system/etc/font_fallback.xml ] && FONT_STACK="font_fallback.xml"

ui_print "  Device     : $MODEL"
ui_print "  Android    : $REL (SDK $API)"
ui_print "  Root       : $ROOT_MGR"
ui_print "  Font Stack : $FONT_STACK"
sleep 2

ui_print "- Setting up EmojiHub data & WebUI..."
DATA_DIR="/data/adb/emojihub"
PACKS_DIR="$DATA_DIR/packs"
CFG="$DATA_DIR/config.env"
mkdir -p "$PACKS_DIR"

if [ -d "$MODPATH/ui" ] && [ ! -d "$MODPATH/webroot" ]; then
  cp -a "$MODPATH/ui" "$MODPATH/webroot"
fi

set_perm_recursive "$MODPATH" 0 0 0755 0644
[ -f "$MODPATH/bin/emojihub.sh" ] && set_perm "$MODPATH/bin/emojihub.sh" 0 0 0755
for s in action.sh post-mount.sh post-fs-data.sh service.sh uninstall.sh; do
  [ -f "$MODPATH/$s" ] && set_perm "$MODPATH/$s" 0 0 0755
done
sleep 3

ui_print "- Checking saved packs & previous config..."
if [ -f "$CFG" ]; then
  ACTIVE_PACK="stock"
  ACTIVE_PACK_NAME="System Stock"
  ACTIVE_METHOD="hybrid"
  . "$CFG" 2>/dev/null
  if [ -n "$ACTIVE_PACK" ] && [ "$ACTIVE_PACK" != "stock" ] && [ -f "$PACKS_DIR/$ACTIVE_PACK.ttf" ]; then
    ui_print "  Restoring active pack: $ACTIVE_PACK_NAME ($ACTIVE_METHOD)"
    sh "$MODPATH/bin/emojihub.sh" apply "$ACTIVE_PACK" "$ACTIVE_METHOD" "$ACTIVE_PACK_NAME" >/dev/null 2>&1
  else
    ui_print "  Config preserved (System Stock active)"
  fi
else
  ui_print "  Fresh install ready"
fi
sleep 2

if [ -f /data/adb/susfs4ksu/config.sh ] && grep -q '^auto_try_umount=1' /data/adb/susfs4ksu/config.sh 2>/dev/null; then
  ui_print "! Note: SuSFS auto_try_umount=1 detected."
  ui_print "  Read the warning card on Home screen after reboot."
  sleep 2
fi

ui_print "- Installation complete! Reboot and tap Action to open EmojiHub."
sleep 2

ui_print " "
print_ascii << 'EOF_B3'
            _             _         _____ 
           (_)           | |       |  _  |
  ___ _ __  _  ___  _   _| |   ___ | | | |
 / _ \ '_ \| |/ _ \| | | | |  / _ \| | | |
|  __/ | | | | (_) | |_| |_| | (_) \ \_/ /
 \___|_| |_| |\___/ \__, (_)  \___/ \___/ 
          _/ |       __/ |      ______    
         |__/       |___/      |______|   
EOF_B3
ui_print " "
