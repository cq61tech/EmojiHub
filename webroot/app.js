(() => {
  const REMOTE_CATALOG = "https://raw.githubusercontent.com/cq61tech/EmojiHub/main/webroot/catalog.json";
  const SH_BIN = '([ -x /data/adb/modules/EmojiHub/bin/emojihub.sh ] && /data/adb/modules/EmojiHub/bin/emojihub.sh || /data/adb/modules_update/EmojiHub/bin/emojihub.sh)';

  const METHODS = [
    {
      id: "hybrid",
      name: "Hybrid Fallback",
      short: "Android 15–17 (SDK 35–37)",
      body: "Patches both font_fallback.xml and fonts.xml, then mounts the pack alongside NotoColorEmoji.ttf. Built for Android 15, 16, and 17 where the system switched away from fonts.xml.",
      note: "Best default on AOSP / Pixel ROMs running Android 15 or newer."
    },
    {
      id: "spoof",
      name: "Direct Spoof",
      short: "Android 10–14 & DenyList",
      body: "Replaces the system emoji filename directly without touching XML configs. Apps hidden behind DenyList still find the exact expected file path and won't crash.",
      note: "Pick this on Android 10–14 or if banking apps dislike XML edits."
    },
    {
      id: "prepend",
      name: "Safe Prepend",
      short: "Fallback to stock glyphs",
      body: "Keeps your stock NotoColorEmoji.ttf intact and puts the selected pack ahead of it in XML order. If a pack misses newer Unicode emojis, Android falls back to stock instead of blank boxes.",
      note: "Great for older or stylized packs like Blobmoji and OpenMoji."
    },
    {
      id: "oem_deep",
      name: "OEM Deep",
      short: "One UI, HyperOS, ColorOS",
      body: "Maps OEM emoji files (SamsungColorEmoji, ColorUniEmoji, MiuiColorEmoji, etc.) across /system and /product, rewrites XML entries, and blocks Play Services dynamic font overrides.",
      note: "Use this on stock OEM skins where regular NotoColorEmoji replacement gets ignored."
    }
  ];

  const state = {
    isRootWebUI: typeof window.ksu !== "undefined" && typeof window.ksu.exec === "function",
    status: {
      sdk: 37,
      android: "17",
      device: "Preview Device",
      root: "Preview",
      recommended: "hybrid",
      active_pack: "stock",
      active_pack_name: "System Stock",
      active_method: "hybrid",
      gms_block: false,
      pending_reboot: false,
      has_font_fallback: true,
      oem_fonts: [],
      installed_packs: []
    },
    catalog: [],
    localDownloads: [],
    activeTab: "catalog",
    pendingMethodId: null,
    busyPackId: null
  };

  let cbSeq = 0;
  let toastTimer = null;

  function shQuote(val) {
    return "'" + String(val).replace(/'/g, "'\\''") + "'";
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
  }

  function formatBytes(bytes) {
    if (!bytes) return "";
    const mb = bytes / (1024 * 1024);
    return mb >= 1 ? mb.toFixed(1) + " MB" : Math.round(bytes / 1024) + " KB";
  }

  function ksuExec(cmd) {
    return new Promise((resolve, reject) => {
      if (!state.isRootWebUI) {
        reject(new Error("WebUI bridge unavailable"));
        return;
      }
      const cbName = "__eh_cb_" + (++cbSeq);
      window[cbName] = (errno, stdout, stderr) => {
        delete window[cbName];
        resolve({ errno: Number(errno), stdout: String(stdout || ""), stderr: String(stderr || "") });
      };
      try {
        window.ksu.exec(cmd, "{}", cbName);
      } catch (err) {
        delete window[cbName];
        reject(err);
      }
    });
  }

  async function runTool(args) {
    const quoted = args.map(shQuote).join(" ");
    const res = await ksuExec(`${SH_BIN} ${quoted}`);
    return res;
  }

  async function loadCatalog(useRemote = false) {
    try {
      const target = useRemote ? REMOTE_CATALOG + "?t=" + Date.now() : "./catalog.json";
      const res = await fetch(target, { cache: "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      if (Array.isArray(data.packs)) {
        state.catalog = data.packs;
        if (useRemote) showToast("Catalog synced (" + data.packs.length + " packs)");
      }
    } catch (err) {
      if (useRemote) showToast("Could not sync remote catalog");
    }
  }

  async function refreshStatus() {
    if (!state.isRootWebUI) {
      document.getElementById("previewBanner").classList.add("show");
      renderAll();
      return;
    }
    try {
      const res = await runTool(["status"]);
      if (res.errno === 0 && res.stdout.trim()) {
        state.status = JSON.parse(res.stdout.trim());
      }
    } catch (err) {
      showToast("Failed to read module status");
    }
    renderAll();
  }

  async function scanLocalDownloads() {
    if (!state.isRootWebUI) {
      state.localDownloads = [];
      renderPacks();
      return;
    }
    try {
      const res = await runTool(["scan_downloads"]);
      if (res.errno === 0 && res.stdout.trim()) {
        state.localDownloads = JSON.parse(res.stdout.trim());
      }
    } catch (err) {
      state.localDownloads = [];
    }
    renderPacks();
  }

  function renderHeader() {
    const s = state.status;
    document.getElementById("deviceLine").textContent = `${s.device} • SDK ${s.sdk}`;
    document.getElementById("rootBadge").textContent = s.root;
    document.getElementById("activePackBadge").textContent = s.active_pack_name || "System Stock";
    document.getElementById("metaAndroid").textContent = `Android ${s.android} (${s.sdk})`;

    const methodObj = METHODS.find(m => m.id === s.active_method);
    document.getElementById("metaMethod").textContent = methodObj ? methodObj.name : s.active_method;
    document.getElementById("metaStack").textContent = s.has_font_fallback ? "font_fallback.xml" : "fonts.xml";

    document.getElementById("gmsToggle").checked = Boolean(s.gms_block);
    document.getElementById("rebootBanner").classList.toggle("show", Boolean(s.pending_reboot));
  }

  function renderMethods() {
    const grid = document.getElementById("methodGrid");
    grid.innerHTML = "";
    const s = state.status;

    METHODS.forEach(m => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "method-card" + (s.active_method === m.id ? " selected" : "");
      const isRec = s.recommended === m.id;
      btn.innerHTML = `
        <div class="method-top">
          <span class="method-name">${m.name}</span>
          ${isRec ? '<span class="pill-badge rec">Rec</span>' : ""}
        </div>
        <span class="method-hint">${m.short}</span>
      `;
      btn.addEventListener("click", () => openMethodModal(m));
      grid.appendChild(btn);
    });
  }

  function openMethodModal(method) {
    state.pendingMethodId = method.id;
    document.getElementById("modalTitle").textContent = method.name;
    document.getElementById("modalBody").textContent = method.body;
    document.getElementById("modalNote").textContent = method.note;
    document.getElementById("modalRecBadge").style.display =
      state.status.recommended === method.id ? "inline-flex" : "none";
    document.getElementById("methodModal").classList.add("open");
  }

  function closeMethodModal() {
    state.pendingMethodId = null;
    document.getElementById("methodModal").classList.remove("open");
  }

  async function applyMethodSelection() {
    const methodId = state.pendingMethodId;
    if (!methodId) return;
    closeMethodModal();

    if (!state.isRootWebUI) {
      state.status.active_method = methodId;
      renderAll();
      showToast("Preview: method set to " + methodId);
      return;
    }

    if (state.status.active_pack && state.status.active_pack !== "stock") {
      showToast("Re-applying active pack with " + methodId + "...");
      const res = await runTool(["apply", state.status.active_pack, methodId, state.status.active_pack_name]);
      if (res.errno === 0) {
        showToast(res.stdout.replace(/^OK:/, "").trim());
        await refreshStatus();
      } else {
        showToast(res.stdout.replace(/^ERR:/, "").trim() || "Failed to apply method");
      }
    } else {
      state.status.active_method = methodId;
      renderAll();
      showToast("Method selected. Now apply any emoji pack.");
    }
  }

  function isInstalled(packId) {
    return (state.status.installed_packs || []).find(p => p.id === packId);
  }

  function renderPacks() {
    const list = document.getElementById("packList");
    list.innerHTML = "";

    if (state.activeTab === "local") {
      if (!state.localDownloads.length) {
        list.innerHTML = '<div class="empty-state">No .ttf files found in /sdcard/Download.<br/>Drop any custom emoji .ttf there and tap Local .ttf again.</div>';
        return;
      }
      state.localDownloads.forEach(file => {
        const card = document.createElement("div");
        card.className = "pack-card";
        card.innerHTML = `
          <div class="pack-header">
            <div>
              <div class="pack-title">${file.name}</div>
              <div class="pack-desc">${file.path}</div>
            </div>
            <span class="pill-badge">${formatBytes(file.size)}</span>
          </div>
          <div class="pack-actions">
            <span class="pack-meta">Local font file</span>
            <button class="btn btn-primary">Import &amp; Apply</button>
          </div>
        `;
        card.querySelector("button").addEventListener("click", async () => {
          showToast("Importing " + file.name + "...");
          const imp = await runTool(["import", file.path]);
          if (imp.errno !== 0 || !imp.stdout.startsWith("OK:")) {
            showToast(imp.stdout.replace(/^ERR:/, "").trim() || "Invalid TTF file");
            return;
          }
          const newId = imp.stdout.replace(/^OK:/, "").trim();
          const niceName = file.name.replace(/\.ttf$/i, "");
          const app = await runTool(["apply", newId, state.status.active_method, niceName]);
          showToast((app.stdout || "Done").replace(/^(OK|ERR):/, "").trim());
          await refreshStatus();
        });
        list.appendChild(card);
      });
      return;
    }

    let items = state.catalog;
    if (state.activeTab === "downloaded") {
      const installedIds = new Set((state.status.installed_packs || []).map(p => p.id));
      const knownIds = new Set(state.catalog.map(p => p.id));
      const extras = (state.status.installed_packs || [])
        .filter(p => !knownIds.has(p.id))
        .map(p => ({
          id: p.id,
          name: p.id,
          tag: "Custom",
          description: "Imported local emoji font.",
          size: formatBytes(p.size),
          url: ""
        }));
      items = [...state.catalog.filter(p => installedIds.has(p.id)), ...extras];
      if (!items.length) {
        list.innerHTML = '<div class="empty-state">No packs downloaded yet. Switch to Catalog to grab one.</div>';
        return;
      }
    }

    items.forEach(pack => {
      const installed = isInstalled(pack.id);
      const isActive = state.status.active_pack === pack.id;
      const isBusy = state.busyPackId === pack.id;

      const card = document.createElement("div");
      card.className = "pack-card" + (isActive ? " is-active" : "");

      const previewHtml = `
        <div class="preview-box">
          <img src="previews/${pack.id}.png" alt="${pack.name} preview"
               onerror="this.style.display='none';this.nextElementSibling.style.display='block';" />
          <span class="preview-fallback" style="display:none">${pack.name} • ${pack.tag}</span>
        </div>
      `;

      let buttonsHtml = "";
      if (isBusy) {
        buttonsHtml = '<button class="btn" disabled>Working...</button>';
      } else if (!installed) {
        buttonsHtml = '<button class="btn btn-primary" data-act="download">Download</button>';
      } else {
        buttonsHtml = `
          <button class="btn btn-danger" data-act="delete">Delete</button>
          <button class="btn btn-primary" data-act="apply">${isActive ? "Re-apply" : "Apply"}</button>
        `;
      }

      card.innerHTML = `
        <div class="pack-header">
          <div>
            <div class="pack-title">${pack.name}</div>
            <div class="pack-desc">${pack.description}</div>
          </div>
          <span class="pill-badge ${isActive ? "active" : ""}">${isActive ? "Active" : pack.tag}</span>
        </div>
        ${previewHtml}
        <div class="pack-actions">
          <span class="pack-meta">${installed ? "Saved • " + formatBytes(installed.size) : pack.size}</span>
          <div class="btn-group">${buttonsHtml}</div>
        </div>
      `;

      const dlBtn = card.querySelector('[data-act="download"]');
      if (dlBtn) {
        dlBtn.addEventListener("click", () => handleDownload(pack));
      }
      const applyBtn = card.querySelector('[data-act="apply"]');
      if (applyBtn) {
        applyBtn.addEventListener("click", () => handleApply(pack));
      }
      const delBtn = card.querySelector('[data-act="delete"]');
      if (delBtn) {
        delBtn.addEventListener("click", () => handleDelete(pack));
      }

      list.appendChild(card);
    });
  }

  async function handleDownload(pack) {
    if (!state.isRootWebUI) {
      showToast("Open in KernelSU / KsuWebUI to download packs");
      return;
    }
    state.busyPackId = pack.id;
    renderPacks();
    showToast("Downloading " + pack.name + "...");
    try {
      const res = await runTool(["download", pack.id, pack.url]);
      if (res.errno === 0) {
        showToast(pack.name + " ready. Tap Apply.");
      } else {
        showToast(res.stdout.replace(/^ERR:/, "").trim() || "Download failed");
      }
    } finally {
      state.busyPackId = null;
      await refreshStatus();
    }
  }

  async function handleApply(pack) {
    if (!state.isRootWebUI) {
      showToast("Preview: would apply " + pack.name);
      return;
    }
    state.busyPackId = pack.id;
    renderPacks();
    try {
      const res = await runTool(["apply", pack.id, state.status.active_method, pack.name]);
      showToast((res.stdout || "Done").replace(/^(OK|ERR):/, "").trim());
    } finally {
      state.busyPackId = null;
      await refreshStatus();
    }
  }

  async function handleDelete(pack) {
    if (!state.isRootWebUI) return;
    await runTool(["delete_pack", pack.id]);
    showToast("Deleted " + pack.name);
    await refreshStatus();
  }

  function renderAll() {
    renderHeader();
    renderMethods();
    renderPacks();
  }

  // Event wiring
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.activeTab = btn.dataset.tab;
      if (state.activeTab === "local") {
        scanLocalDownloads();
      } else {
        renderPacks();
      }
    });
  });

  document.getElementById("modalCancelBtn").addEventListener("click", closeMethodModal);
  document.getElementById("modalApplyBtn").addEventListener("click", applyMethodSelection);
  document.getElementById("methodModal").addEventListener("click", e => {
    if (e.target.id === "methodModal") closeMethodModal();
  });

  document.getElementById("refreshCatalogBtn").addEventListener("click", async () => {
    await loadCatalog(true);
    renderPacks();
  });

  document.getElementById("gmsToggle").addEventListener("change", async e => {
    if (!state.isRootWebUI) return;
    const res = await runTool(["toggle_gms", e.target.checked ? "1" : "0"]);
    showToast((res.stdout || "Updated").replace(/^(OK|ERR):/, "").trim());
    await refreshStatus();
  });

  document.getElementById("clearCacheBtn").addEventListener("click", async () => {
    if (!state.isRootWebUI) {
      showToast("Open in KernelSU / KsuWebUI to clear caches");
      return;
    }
    const res = await runTool(["clear_cache"]);
    showToast((res.stdout || "Cleaned").replace(/^(OK|ERR):/, "").trim());
  });

  document.getElementById("revertBtn").addEventListener("click", async () => {
    if (!state.isRootWebUI) return;
    const res = await runTool(["revert"]);
    showToast((res.stdout || "Reverted").replace(/^(OK|ERR):/, "").trim());
    await refreshStatus();
  });

  document.getElementById("rebootNowBtn").addEventListener("click", async () => {
    if (!state.isRootWebUI) return;
    showToast("Rebooting...");
    await runTool(["reboot"]);
  });

  (async () => {
    await loadCatalog(false);
    await refreshStatus();
  })();
})();
