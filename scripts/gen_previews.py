import json, pathlib, subprocess, tempfile, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
CATALOG_PATH = ROOT / "webroot/catalog.json"
OUT_DIR = ROOT / "webroot/previews"
OUT_DIR.mkdir(parents=True, exist_ok=True)

SAMPLE_EMOJIS = "😀 🥹 🔥 💀 🫶 👾"

def fmt_mb(n: int) -> str:
    return f"{n / (1024 * 1024):.1f} MB"

data = json.loads(CATALOG_PATH.read_text(encoding="utf-8"))

with tempfile.TemporaryDirectory() as tmp:
    tmp_dir = pathlib.Path(tmp)
    for pack in data["packs"]:
        pid = pack["id"]
        url = pack["url"]
        ttf_path = tmp_dir / f"{pid}.ttf"
        html_path = tmp_dir / f"{pid}.html"
        png_path = OUT_DIR / f"{pid}.png"

        print(f"==> Fetching {pid}: {url}")
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "EmojiHub-CI/1.0"})
            with urllib.request.urlopen(req, timeout=60) as resp:
                raw = resp.read()
            if len(raw) < 65536 or raw[:4] not in (b"\x00\x01\x00\x00", b"OTTO", b"true", b"ttcf"):
                print(f"SKIP {pid}: invalid font header ({len(raw)} bytes)")
                continue
            ttf_path.write_bytes(raw)
            pack["size"] = fmt_mb(len(raw))
        except Exception as e:
            print(f"FAIL {pid}: {e}")
            continue

        html = f"""<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  @font-face {{
    font-family: 'PackPreview';
    src: url('{ttf_path.as_uri()}') format('truetype');
  }}
  html, body {{
    margin: 0;
    padding: 0;
    width: 360px;
    height: 64px;
    background: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }}
  .row {{
    font-family: 'PackPreview', sans-serif;
    font-size: 38px;
    letter-spacing: 6px;
    line-height: 1;
    white-space: nowrap;
  }}
</style>
</head>
<body><div class="row">{SAMPLE_EMOJIS}</div></body>
</html>"""
        html_path.write_text(html, encoding="utf-8")

        subprocess.run([
            "google-chrome",
            "--headless=new",
            "--no-sandbox",
            "--disable-gpu",
            "--hide-scrollbars",
            "--default-background-color=00000000",
            "--window-size=360,64",
            f"--screenshot={png_path}",
            html_path.as_uri(),
        ], check=True)
        print(f"OK {pid} -> {png_path.name} ({pack['size']})")

CATALOG_PATH.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
