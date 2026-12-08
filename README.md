<div align="center">

# 🎨 EmojiHub

**Systemless emoji manager with a built-in WebUI for Android 10–17**

[![Release](https://img.shields.io/github/v/release/cq61tech/EmojiHub?style=flat-square&color=0d84ff)](https://github.com/cq61tech/EmojiHub/releases/latest)
[![Android](https://img.shields.io/badge/Android-10--17%20(SDK%2029--37)-3ddc84?style=flat-square&logo=android&logoColor=white)](#compatibility)
[![Root](https://img.shields.io/badge/Root-Magisk%20%7C%20KernelSU%20%7C%20APatch-ff9f0a?style=flat-square)](#installation)
[![License](https://img.shields.io/github/license/cq61tech/EmojiHub?style=flat-square)](LICENSE)

</div>

EmojiHub lets you download, switch, and manage system emoji fonts directly from your root manager's **Action** button — no reflashing a separate ZIP every time you want to try a different emoji set.

Font files aren't bundled inside the module ZIP, so the flashable package stays tiny and packs are pulled on demand into `/data/adb/emojihub/packs`.

---

## ✨ Features

- **On-demand pack catalog** — download and switch between Apple iOS, Windows 11 Fluent, Samsung One UI, Twemoji, Google Noto (CBDT & COLRv1), Blobmoji, OpenMoji, and Tossface straight from the WebUI.
- **Local `.ttf` import** — drop any valid `.ttf` emoji font into `/sdcard/Download` and import it from the **Local .ttf** tab.
- **Live download progress** — background downloads with real-time percentage, transferred MB counter, and cancel support.
- **4 install methods** — handles legacy `fonts.xml` (Android 10–14), newer `font_fallback.xml` (Android 15–17), and OEM font paths (One UI, HyperOS, ColorOS, etc.).
- **KernelSU metamodule sync + fallback** — automatically mirrors changes into active `meta-overlayfs` / `meta-overlayfsx` images on apply or revert, and falls back to a `post-mount.sh` bind-mount if no metamodule is installed.
- **GMS & Gboard cache cleanup** — blocks Play Services font overrides and clears `/data/fonts`, `Noto_COLR_Emoji_Compat`, Gboard, and Meta app emoji caches.
- **Built-in crash guard** — if SystemUI restarts 5 times in a row, the active overlay disables itself automatically so you don't get stuck in a bootloop.
- **WebUI extras** — AMOLED dark interface with Liquid Glass / Classic Blur dock modes, live emoji test box, and English / Turkish / Russian UI support.

---

## 📦 Included Catalog

| Pack | Format | Notes |
| --- | --- | --- |
| **Apple iOS** | CBDT | Latest iOS emoji set packaged for Android |
| **Windows 11 Fluent** | 3D / CBDT | Microsoft Fluent 3D emoji build |
| **Samsung One UI** | CBDT | One UI 7/8 emoji style for AOSP & other ROMs |
| **Twemoji (Twitter / X)** | Flat / CBDT | Clean flat vector-style build |
| **Google Noto (Latest)** | CBDT | Upstream Noto Color Emoji with latest Unicode glyphs |
| **Google Noto COLRv1** | COLRv1 | Vector build with smaller footprint (Android 13+) |
| **Blobmoji** | CBDT | Classic Android blob emojis |
| **OpenMoji** | CBDT | Open-source outlined emoji set |
| **Tossface** | CBDT | Minimal flat emoji set |

> You can also refresh the catalog without updating the module using the **Sync** button in the Packs tab.

---

## 🛠️ Install Methods

EmojiHub detects your Android SDK, font XML layout, and OEM emoji files automatically, then marks the recommended method in the **Methods** tab:

- **Hybrid Fallback** *(Default on Android 15–17 / SDK 35–37)* — Replaces `NotoColorEmoji.ttf` for `font_fallback.xml` stacks, clears GMS/Gboard caches, syncs metamodule images, and uses `post-mount.sh` bind-mount if no metamodule is present.
- **Direct Spoof** *(Best for Android 10–14 & strict DenyList setups)* — Replaces the stock emoji path directly without modifying any XML files.
- **Safe Prepend** — Leaves stock `NotoColorEmoji.ttf` untouched and prepends `EmojiHub.ttf` in XML fallback order so missing glyphs fall back cleanly. Requires Magisk or a KernelSU metamodule.
- **OEM Deep** *(One UI, HyperOS, ColorOS, etc.)* — Maps OEM-specific font names (`SamsungColorEmoji.ttf`, `ColorUniEmoji.ttf`, `MiuiColorEmoji.ttf`, `VivoColorEmoji.ttf`, `HwColorEmoji.ttf`) across `/system` and `/product` and enables GMS font update blocking.

---

## 📲 Installation

1. Grab the latest `EmojiHub-vX.X.X.zip` from [Releases](https://github.com/cq61tech/EmojiHub/releases/latest).
2. Flash it in **Magisk**, **KernelSU**, or **APatch** and reboot.
3. Open your root manager, find **EmojiHub**, and tap **Action** (or open its WebUI via KsuWebUI / MMRL).
4. Download a pack, hit **Apply**, and reboot once.

Updating to a newer version keeps your downloaded packs in `/data/adb/emojihub/packs` and restores your active pack automatically during flash.

---

## ⚠️ Important: KernelSU & SuSFS Users

If your emojis stay stock after rebooting — or only change inside your keyboard while regular apps still show stock emojis — it is almost always caused by mount hiding:

1. **KernelSU (`Unmount modules by default`):**  
   Open **KernelSU → Settings** and turn **OFF** `Unmount modules by default`, then reboot. Keep unmount enabled manually (via Custom profile) only for banking or root-checking apps that actually need it.
2. **SuSFS (`susfs4ksu`):**  
   If `auto_try_umount=1` is set in `/data/adb/susfs4ksu/config.sh`, SuSFS unmounts the font for every non-root app. Change it to `auto_try_umount=0` (or toggle it in the SuSFS WebUI) and reboot. EmojiHub's Home screen checks this file and flags it in red if it's still enabled.
3. **OverlayFS Metamodules:**  
   On newer KernelSU builds, `meta-overlayfs` or `meta-overlayfsx` is recommended for systemless mounts. EmojiHub syncs the metamodule image automatically when you apply or revert a pack.
4. **Gboard still showing Google emojis:**  
   Open **EmojiHub → Settings**, turn on **Block GMS Font Updates**, tap **Clear Emoji Caches** (wipes `Noto_COLR_Emoji_Compat` and Gboard's cache), and reopen Gboard.

---

## 📱 Compatibility

- **Android:** 10 to 17 (SDK 29–37)
- **Root managers:** Magisk, KernelSU, KernelSU Next, APatch
- **ROMs:** AOSP, Pixel, Evolution X, LineageOS, crDroid, One UI, HyperOS, ColorOS, and other OEM skins

---

## 🙏 Credits

- Upstream font builds and maintainers: `apple-emoji-linux`, Google Noto, Twemoji, Blobmoji, OpenMoji, Tossface, Samsung One UI & Windows Fluent community builds.
- WebUI bridge: KernelSU WebUI / KsuWebUI / MMRL.

---

## 📄 License

Released under the [MIT License](LICENSE).
