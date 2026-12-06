# EmojiHub

Multi-pack emoji manager for **Magisk**, **KernelSU**, and **APatch** with a built-in WebUI and support for **Android 10–17 (SDK 29–37)**.

Instead of bundling a single 40+ MB font inside a flashable ZIP, EmojiHub stays under 1 MB and lets you preview, download, switch, or import `.ttf` emoji packs directly from your phone.

## Features

- **Broad Android Support (SDK 29–37):** Automatically detects Android 15–17 `font_fallback.xml`, legacy `fonts.xml`, and OEM emoji font paths (`SamsungColorEmoji`, `ColorUniEmoji`, `MiuiColorEmoji`, etc.).
- **4 Apply Methods:**
  - **Hybrid Fallback** — Recommended for Android 15–17 (AOSP / Pixel). Patches both `font_fallback.xml` and `fonts.xml`.
  - **Direct Spoof** — Recommended for Android 10–14 and DenyList setups. Keeps stock filenames untouched in XML.
  - **Safe Prepend** — Prepends the chosen pack above `NotoColorEmoji.ttf` so missing glyphs fall back to stock instead of blank boxes.
  - **OEM Deep** — Targets `/system` + `/product` OEM emoji files and blocks GMS dynamic font overrides.
- **On-Demand Pack Catalog:** Apple iOS, Windows 11 Fluent, Samsung One UI, Twemoji, Google Noto (CBDT & COLRv1), Blobmoji, OpenMoji, and Tossface — plus local `.ttf` import from `/sdcard/Download`.
- **Live Test Bar:** Built-in 12-emoji preview bar and text input box to verify your active emoji rendering on the spot.
- **Magisk WebUI Support:** Tapping **Action** in Magisk opens KsuWebUI / WebUI X / MMRL if installed, or automatically downloads and installs `KsuWebUIStandalone`.
- **Safety & Maintenance:** Bootloop safeguard (auto-disables after 2 failed boots), GMS font update blocker, Gboard/Meta emoji cache cleaner, and one-tap revert to stock.

## Installation

1. Download the latest `EmojiHub-*.zip` from [Releases](https://github.com/cq61tech/EmojiHub/releases).
2. Flash it in Magisk, KernelSU, or APatch and reboot.
3. Open **WebUI** (KernelSU / APatch) or tap **Action** (Magisk).
4. Pick a pack from the catalog (or import a local `.ttf`), choose a method, tap **Apply**, and reboot.

## License

Code is licensed under the [MIT License](LICENSE). Third-party emoji fonts downloaded via the catalog remain the property of their respective authors and licenses.
