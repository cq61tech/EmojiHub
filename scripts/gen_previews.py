import json, pathlib, re, subprocess, tempfile, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
CATALOG_PATH = ROOT / "ui/catalog.json"
OUT_DIR = ROOT / "ui/previews"
OUT_DIR.mkdir(parents=True, exist_ok=True)

SAMPLE_EMOJIS = ["😀", "🥹", "🔥", "💀", "🫶", "👾"]
UA = {"User-Agent": "EmojiHub-CI/1.0"}

def fmt_mb(n: int) -> str:
    return f"{n / (1024 * 1024):.1f} MB"

def is_valid_font(raw: bytes) -> bool:
    return len(raw) >= 65536 and raw[:4] in (b"\x00\x01\x00\x00", b"OTTO", b"true", b"ttcf")

def fetch_bytes(url: str) -> bytes:
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as resp:
        return resp.read()

def fetch_json(url: str):
    req = urllib.request.Request(url, headers={**UA, "Accept": "application/vnd.github+json"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))

def to_media_lfs(url: str):
    m = re.match(r"https://raw\.githubusercontent\.com/([^/]+/[^/]+)/(.+)", url)
    if m:
        return f"https://media.githubusercontent.com/media/{m.group(1)}/{m.group(2)}"
    m = re.match(r"https://github\.com/([^/]+/[^/]+)/raw/(.+)", url)
    if m:
        return f"https://media.githubusercontent.com/media/{m.group(1)}/{m.group(2)}"
    return None

def gh_contents_ttf(repo: str, path: str, include=(), exclude=()):
    urls = []
    try:
        items = fetch_json(f"https://api.github.com/repos/{repo}/contents/{path}")
        if not isinstance(items, list):
            return []
        for it in items:
            name = it.get("name", "").lower()
            dl = it.get("download_url", "")
            if not name.endswith(".ttf") or not dl:
                continue
            if include and not any(k in name for k in include):
                continue
            if exclude and any(k in name for k in exclude):
                continue
            urls.append(dl)
    except Exception as e:
        print(f"  [contents] {repo}/{path} failed: {e}")
    return urls

def gh_latest_release_ttf(repo: str):
    urls = []
    try:
        rel = fetch_json(f"https://api.github.com/repos/{repo}/releases/latest")
        for asset in rel.get("assets", []):
            name = asset.get("name", "").lower()
            dl = asset.get("browser_download_url", "")
            if name.endswith(".ttf") and dl:
                urls.append(dl)
    except Exception as e:
        print(f"  [releases] {repo} failed: {e}")
    return urls

def gh_tree_ttf(repo: str, prefer: str = ""):
    urls = []
    for branch in ("main", "master"):
        try:
            tree = fetch_json(f"https://api.github.com/repos/{repo}/git/trees/{branch}?recursive=1")
            for node in tree.get("tree", []):
                p = node.get("path", "")
                if p.lower().endswith(".ttf"):
                    raw_u = f"https://raw.githubusercontent.com/{repo}/{branch}/{p}"
                    if prefer and prefer.lower() in p.lower():
                        urls.insert(0, raw_u)
                    else:
                        urls.append(raw_u)
            if urls:
                break
        except Exception:
            pass
    return urls

def candidate_urls(pack: dict):
    pid = pack["id"]
    urls = [pack["url"]]
    if pid == "apple_ios":
        urls += gh_latest_release_ttf("samuelngs/apple-emoji-linux")
        urls += gh_tree_ttf("Keinta15/Magisk-iOS-Emoji", "NotoColorEmoji")
    elif pid == "fluent_win11":
        urls += gh_tree_ttf("Magisk-Modules-Alt-Repo/FluentEmojiMagisk", "NotoColorEmoji")
        urls += gh_latest_release_ttf("Magisk-Modules-Alt-Repo/FluentEmojiMagisk")
    elif pid == "noto_latest":
        urls += gh_contents_ttf("googlefonts/noto-emoji", "fonts", include=("notocoloremoji",), exclude=("colr", "windows", "noflags"))
        urls += gh_contents_ttf("googlefonts/noto-emoji", "fonts", include=("notocoloremoji",), exclude=("colr",))
        urls += gh_contents_ttf("google/fonts", "ofl/notocoloremoji", include=("notocoloremoji",))
        urls += [
            "https://cdn.jsdelivr.net/gh/googlefonts/noto-emoji@main/fonts/NotoColorEmoji.ttf",
            "https://raw.githubusercontent.com/google/fonts/main/ofl/notocoloremoji/NotoColorEmoji-Regular.ttf",
        ]
    elif pid == "noto_colrv1":
        urls += gh_contents_ttf("googlefonts/noto-emoji", "fonts", include=("colrv1",), exclude=("noflags",))
        urls += gh_contents_ttf("googlefonts/noto-emoji", "fonts", include=("colr",))
        urls += gh_contents_ttf("googlefonts/noto-emoji", "colrv1/fonts", include=("colr",))
        urls += gh_tree_ttf("googlefonts/noto-emoji", "COLRv1")
        urls += [
            "https://cdn.jsdelivr.net/gh/googlefonts/noto-emoji@main/fonts/Noto-COLRv1.ttf",
            "https://raw.githubusercontent.com/googlefonts/noto-emoji/main/fonts/Noto-COLRv1.ttf",
        ]
    seen, out = set(), []
    for u in urls:
        if u and u not in seen:
            seen.add(u)
            out.append(u)
    return out

def download_working_font(pack: dict):
    for url in candidate_urls(pack):
        try:
            raw = fetch_bytes(url)
            if raw.startswith(b"version https://git-lfs"):
                lfs_url = to_media_lfs(url)
                if lfs_url:
                    print(f"  [lfs] redirecting -> {lfs_url}")
                    raw = fetch_bytes(lfs_url)
                    url = lfs_url
            if is_valid_font(raw):
                return url, raw
            print(f"  [skip] {url} -> invalid header ({len(raw)} bytes)")
        except Exception as e:
            print(f"  [err] {url} -> {e}")
    return None, None

data = json.loads(CATALOG_PATH.read_text(encoding="utf-8"))
summary = []

with tempfile.TemporaryDirectory() as tmp:
    tmp_dir = pathlib.Path(tmp)
    for pack in data["packs"]:
        pid = pack["id"]
        ttf_path = tmp_dir / f"{pid}.ttf"
        html_path = tmp_dir / f"{pid}.html"
        png_path = OUT_DIR / f"{pid}.png"

        print(f"==> Resolving {pid}...")
        good_url, raw = download_working_font(pack)
        if not raw:
            summary.append((pid, "FAIL", "no valid ttf found"))
            continue

        pack["url"] = good_url
        pack["size"] = fmt_mb(len(raw))
        ttf_path.write_bytes(raw)

        spans = "".join(f"<span>{e}</span>" for e in SAMPLE_EMOJIS)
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
    width: 420px;
    height: 64px;
    background: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }}
  .row {{
    font-family: 'PackPreview', sans-serif;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
    font-size: 34px;
    line-height: 1;
  }}
  .row span {{
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 46px;
    height: 46px;
  }}
</style>
</head>
<body><div class="row">{spans}</div></body>
</html>"""
        html_path.write_text(html, encoding="utf-8")

        subprocess.run([
            "google-chrome",
            "--headless=new",
            "--no-sandbox",
            "--disable-gpu",
            "--hide-scrollbars",
            "--virtual-time-budget=2000",
            "--default-background-color=00000000",
            "--window-size=420,64",
            f"--screenshot={png_path}",
            html_path.as_uri(),
        ], check=True)
        summary.append((pid, "OK", f"{pack['size']} <- {good_url}"))

CATALOG_PATH.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
print("\n=== PREVIEW SUMMARY ===")
for pid, st, info in summary:
    print(f"{st:4s} | {pid:14s} | {info}")
