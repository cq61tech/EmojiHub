#!/system/bin/sh
MODDIR="${0%/*}"
DATA_DIR="/data/adb/emojihub"
LOG="$DATA_DIR/mount.log"

[ -d "$MODDIR/system" ] || exit 0
mkdir -p "$DATA_DIR"
: > "$LOG"

# Fallback bind-mount for KernelSU/APatch setups without a metamodule (meta-overlayfs / magic_mount).
# Runs after metamount and before Zygote; skips files already mounted by a metamodule.
find "$MODDIR/system" -type f 2>/dev/null | while IFS= read -r src; do
  rel="${src#$MODDIR}"
  dst="$rel"
  if [ ! -f "$dst" ]; then
    alt="${rel#/system}"
    [ -f "$alt" ] && dst="$alt"
  fi
  [ -f "$dst" ] || continue

  s_sz=$(wc -c < "$src" 2>/dev/null | tr -d ' ')
  d_sz=$(wc -c < "$dst" 2>/dev/null | tr -d ' ')
  if [ -n "$s_sz" ] && [ "$s_sz" = "$d_sz" ]; then
    echo "already-mounted: $dst ($s_sz bytes)" >> "$LOG"
    continue
  fi

  chown 0:0 "$src" 2>/dev/null
  chmod 0644 "$src" 2>/dev/null
  if command -v chcon >/dev/null 2>&1; then
    chcon u:object_r:system_file:s0 "$src" 2>/dev/null
  fi

  if mount --bind "$src" "$dst" 2>>"$LOG"; then
    echo "bind-mounted: $src -> $dst" >> "$LOG"
  else
    echo "bind-failed: $src -> $dst" >> "$LOG"
  fi
done
