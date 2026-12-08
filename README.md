<div align="center">

# 🎨 EmojiHub

Systemless emoji manager with a built-in WebUI for Android 10-17.

[![Release](https://img.shields.io/github/v/release/cq61tech/EmojiHub?style=flat-square&color=0d84ff)](https://github.com/cq61tech/EmojiHub/releases/latest)
[![Android](https://img.shields.io/badge/Android-10--17%20(SDK%2029--37)-3ddc84?style=flat-square&logo=android&logoColor=white)](#compatibility)
[![Root](https://img.shields.io/badge/Root-Magisk%20%7C%20KernelSU%20%7C%20APatch-ff9f0a?style=flat-square)](#installation)
[![License](https://img.shields.io/github/license/cq61tech/EmojiHub?style=flat-square)](LICENSE)

</div>

EmojiHub lets you download, swap, and manage system emoji fonts straight from your root manager's **Action** button. You don't have to flash a different zip every time you want to change emojis.

Fonts aren't bundled inside the module zip, so the installer stays small. Packs download on demand to `/data/adb/emojihub/packs` whenever you pick one.

## ✨ What it does

- Download and switch between 9 emoji packs right from the WebUI.
- Import your own `.ttf` emoji fonts from `/sdcard/Download` using the **Local .ttf** tab.
- Background downloader with live percentage, MB counter, and a cancel button.
- 4 install methods covering Android 10-14 (`fonts.xml`), Android 15-17 (`font_fallback.xml`), and OEM ROMs (One UI, HyperOS, ColorOS, etc.).
- Automatically syncs changes to `meta-overlayfs` / `meta-overlayfsx` images on KernelSU, and falls back to a `post-mount.sh` bind-mount if no metamodule is installed.
- Blocks Play Services font overrides and clears `/data/fonts`, `Noto_COLR_Emoji_Compat`, Gboard, and Meta app caches.
- Built-in crash guard: if SystemUI restarts 5 times in a row, the overlay disables itself so you don't end up in a bootloop.
- AMOLED dark WebUI with Liquid Glass / Classic Blur dock options, an emoji test box, and English, Turkish, and Russian languages.

## 📦 Available Packs

| Pack | Format | Notes |
| --- | --- | --- |
| Apple iOS | CBDT | Latest iOS emojis built for Android |
| Windows 11 Fluent | 3D / CBDT | Microsoft Fluent 3D set |
| Samsung One UI | CBDT | One UI 7/8 style for AOSP and other ROMs |
| Twemoji (Twitter / X) | Flat / CBDT | Flat Twemoji build |
| Google Noto (Latest) | CBDT | Upstream Noto Color Emoji |
| Google Noto COLRv1 | COLRv1 | Smaller vector build (Android 13+) |
| Blobmoji | CBDT | Classic Android blobs |
| OpenMoji | CBDT | Open-source outlined emojis |
| Tossface | CBDT | Flat minimal set |

You can hit **Sync** in the Packs tab anytime to fetch catalog updates without updating the module.

## 🛠️ Install Methods

EmojiHub checks your SDK version, font XML setup, and OEM font files automatically and marks the best option for your device in the **Methods** tab:

- **Hybrid Fallback (Android 15-17 / SDK 35-37):** Replaces `NotoColorEmoji.ttf` for `font_fallback.xml` ROMs, wipes GMS/Gboard caches, syncs metamodule images, and uses `post-mount.sh` bind-mount if needed.
- **Direct Spoof (Android 10-14 & DenyList):** Replaces the system emoji font path directly without touching XML files.
- **Safe Prepend:** Keeps stock `NotoColorEmoji.ttf` untouched and puts `EmojiHub.ttf` first in XML order so missing emojis fall back to stock. Needs Magisk or a KernelSU metamodule.
- **OEM Deep (One UI, HyperOS, ColorOS, etc.):** Replaces OEM font names (`SamsungColorEmoji.ttf`, `ColorUniEmoji.ttf`, `MiuiColorEmoji.ttf`, `VivoColorEmoji.ttf`, `HwColorEmoji.ttf`) in `/system` and `/product` and turns on GMS font blocking.

## 📲 How to install

1. Download the latest `EmojiHub-vX.X.X.zip` from [Releases](https://github.com/cq61tech/EmojiHub/releases/latest).
2. Flash it in Magisk, KernelSU, or APatch and reboot.
3. Open your root manager and tap **Action** on EmojiHub (or open the WebUI via KsuWebUI / MMRL).
4. Download any pack, tap **Apply**, and reboot once.

Flashing an update keeps your downloaded fonts in `/data/adb/emojihub/packs` and restores your active pack automatically.

## ⚠️ KernelSU & SuSFS Users (Read This)

If your emojis don't change after rebooting (or only change in your keyboard while other apps still show stock emojis), your mount is probably being unmounted from normal apps:

1. **KernelSU (`Unmount modules by default`):** Go to KernelSU Settings and turn **OFF** `Unmount modules by default`, then reboot. Only enable unmount manually (Custom profile) for banking or root-detecting apps.
2. **SuSFS (`susfs4ksu`):** Check `/data/adb/susfs4ksu/config.sh` (or SuSFS WebUI) and make sure `auto_try_umount=0` is set, then reboot. If it's set to `1`, SuSFS unmounts the font for every non-root app. EmojiHub checks this on the Home screen and highlights it in red if it's still on.
3. **OverlayFS Metamodule:** On newer KernelSU versions, using `meta-overlayfs` or `meta-overlayfsx` is recommended. EmojiHub auto-syncs the metamodule image whenever you apply or revert a pack.
4. **Gboard sticking to default emojis:** Go to EmojiHub Settings, enable **Block GMS Font Updates**, and tap **Clear Emoji Caches** to delete `Noto_COLR_Emoji_Compat` and Gboard's cache.

## 📱 Compatibility

- Android 10 to 17 (SDK 29-37)
- Magisk, KernelSU, KernelSU Next, APatch
- AOSP, Pixel, Evolution X, LineageOS, crDroid, One UI, HyperOS, ColorOS, and other ROMs

## 🙏 Credits

- Font builds: `apple-emoji-linux`, Google Noto, Twemoji, Blobmoji, OpenMoji, Tossface, Samsung One UI & Windows Fluent community builds
- WebUI: KernelSU WebUI / KsuWebUI / MMRL

## 📄 License

[MIT](LICENSE)
