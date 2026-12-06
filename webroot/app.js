(() => {
  const REMOTE_CATALOG = "https://raw.githubusercontent.com/cq61tech/EmojiHub/main/webroot/catalog.json";

  const I18N = {
    en: {
      previewBanner: "Browser preview mode. Open from KernelSU, APatch, or KsuWebUI to apply packs.",
      rebootBanner: "Changes staged. Reboot to load the new emoji font.",
      rebootBtn: "Reboot",
      liveTitle: "Live Emoji Preview",
      liveSub: "Shows what your device currently renders",
      testPlaceholder: "Type or paste emojis here to test...",
      metaAndroid: "Android",
      metaMethod: "Method",
      metaStack: "Font Stack",
      quickTitle: "Quick Actions",
      quickSub: "Fast jumps without scrolling",
      browsePacksTitle: "Browse Emoji Packs",
      browsePacksSub: "Download from catalog or import local .ttf",
      openBtn: "Open",
      checkMethodTitle: "Install Method",
      changeBtn: "Change",
      packsTitle: "Emoji Packs",
      packsSub: "Download on demand or import from /Download",
      syncBtn: "Sync",
      tabCatalog: "Catalog",
      tabDownloaded: "Downloaded",
      tabLocal: "Local .ttf",
      methodsTitle: "Install Method",
      methodsSub: "Tap any method to inspect and apply",
      detectedTitle: "Detected System Environment",
      detectedSub: "Used to pick the recommended method",
      oemFontsLabel: "OEM Emoji Fonts",
      recommendedLabel: "Recommended",
      prefTitle: "Appearance & Language",
      prefSub: "Interface language and dock effect",
      langLabel: "Language",
      dockStyleLabel: "Dock Style",
      dockStyleSub: "Auto uses Classic Blur on Android 10–11",
      dockAuto: "Auto",
      dockLiquid: "Liquid Glass",
      dockClassic: "Classic Blur",
      maintTitle: "Maintenance",
      maintSub: "Cache fixes and stock recovery",
      gmsTitle: "Block GMS Font Updates",
      gmsSub: "Stops Play Services from reverting emojis in /data/fonts",
      cacheTitle: "Clear Emoji Caches",
      cacheSub: "Resets Gboard, Facebook/Messenger, and /data/fonts cache",
      cleanBtn: "Clean",
      revertTitle: "Revert to System Stock",
      revertSub: "Removes active overlay and restores default ROM emojis",
      revertBtn: "Revert",
      creditsTitle: "Credits & About",
      creditsSub: "Open-source module & upstream font projects",
      devLabel: "Developer",
      upstreamLabel: "Emoji Font Sources",
      upstreamSub: "apple-emoji-linux, Google Noto, Twemoji, Blobmoji, OpenMoji, Tossface, One UI & Fluent community builds",
      webuiLabel: "WebUI Ecosystem",
      navHome: "Home",
      navPacks: "Packs",
      navMethods: "Methods",
      navSettings: "Settings",
      recShort: "Rec",
      recFull: "Recommended",
      cancelBtn: "Cancel",
      applyBtn: "Apply",
      reapplyBtn: "Re-apply",
      downloadBtn: "Download",
      deleteBtn: "Delete",
      workingBtn: "Working...",
      activeTag: "Active",
      savedPrefix: "Saved",
      noneLabel: "None",
      importApplyBtn: "Import & Apply",
      localFontLabel: "Local font file",
      emptyDownloaded: "No packs downloaded yet. Switch to Catalog to grab one.",
      emptyLocal: "No .ttf files found in /sdcard/Download. Drop a custom emoji .ttf there and open this tab again.",
      toastCatalogSynced: "Catalog synced ({n} packs)",
      toastCatalogFail: "Could not sync remote catalog",
      toastDownloading: "Downloading {name}...",
      toastReadyApply: "{name} ready. Tap Apply.",
      toastDeleted: "Deleted {name}",
      toastMethodSet: "Method selected. Now apply any emoji pack.",
      toastReapplying: "Re-applying active pack...",
      toastRebooting: "Rebooting...",
      methods: {
        hybrid: {
          name: "Hybrid Fallback",
          short: "Android 15–17 (SDK 35–37)",
          body: "Patches both font_fallback.xml and fonts.xml, then mounts the pack alongside NotoColorEmoji.ttf. Built for Android 15, 16, and 17 where the system switched away from fonts.xml.",
          note: "Best default on AOSP / Pixel ROMs running Android 15 or newer."
        },
        spoof: {
          name: "Direct Spoof",
          short: "Android 10–14 & DenyList",
          body: "Replaces the system emoji filename directly without touching XML configs. Apps hidden behind DenyList still find the exact expected file path and won't crash.",
          note: "Pick this on Android 10–14 or if banking apps dislike XML edits."
        },
        prepend: {
          name: "Safe Prepend",
          short: "Fallback to stock glyphs",
          body: "Keeps your stock NotoColorEmoji.ttf intact and puts the selected pack ahead of it in XML order. Missing newer Unicode emojis fall back to stock instead of blank boxes.",
          note: "Great for older or stylized packs like Blobmoji and OpenMoji."
        },
        oem_deep: {
          name: "OEM Deep",
          short: "One UI, HyperOS, ColorOS",
          body: "Maps OEM emoji files (SamsungColorEmoji, ColorUniEmoji, MiuiColorEmoji, etc.) across /system and /product, rewrites XML entries, and blocks Play Services dynamic font overrides.",
          note: "Use this on stock OEM skins where regular NotoColorEmoji replacement gets ignored."
        }
      }
    },
    tr: {
      previewBanner: "Tarayıcı önizleme modu. Paket uygulamak için KernelSU, APatch veya KsuWebUI içinden aç.",
      rebootBanner: "Değişiklikler hazırlandı. Yeni emojilerin yüklenmesi için yeniden başlat.",
      rebootBtn: "Yeniden Başlat",
      liveTitle: "Canlı Emoji Önizleme",
      liveSub: "Cihazının şu an gösterdiği aktif emojiler",
      testPlaceholder: "Test etmek için buraya emoji yaz veya yapıştır...",
      metaAndroid: "Android",
      metaMethod: "Metot",
      metaStack: "Font Yapısı",
      quickTitle: "Hızlı Erişim",
      quickSub: "Aşağı kaydırmadan doğrudan geç",
      browsePacksTitle: "Emoji Paketleri",
      browsePacksSub: "Katalogdan indir veya yerel .ttf içe aktar",
      openBtn: "Aç",
      checkMethodTitle: "Kurulum Metodu",
      changeBtn: "Değiştir",
      packsTitle: "Emoji Paketleri",
      packsSub: "İstediğini indir veya /Download içinden seç",
      syncBtn: "Yenile",
      tabCatalog: "Katalog",
      tabDownloaded: "İndirilenler",
      tabLocal: "Yerel .ttf",
      methodsTitle: "Kurulum Metodu",
      methodsSub: "Açıklamayı görmek ve uygulamak için dokun",
      detectedTitle: "Algılanan Sistem Ortamı",
      detectedSub: "Önerilen metot buna göre seçilir",
      oemFontsLabel: "OEM Emoji Dosyaları",
      recommendedLabel: "Önerilen",
      prefTitle: "Görünüm ve Dil",
      prefSub: "Arayüz dili ve alt dock efekti",
      langLabel: "Dil",
      dockStyleLabel: "Dock Stili",
      dockStyleSub: "Otomatik mod Android 10–11 için Klasik Blur kullanır",
      dockAuto: "Otomatik",
      dockLiquid: "Liquid Glass",
      dockClassic: "Klasik Blur",
      maintTitle: "Bakım ve Kurtarma",
      maintSub: "Önbellek temizliği ve stok emojilere dönüş",
      gmsTitle: "GMS Font Güncellemelerini Engelle",
      gmsSub: "Play Hizmetlerinin /data/fonts üzerinden emojileri bozmasını durdurur",
      cacheTitle: "Emoji Önbelleklerini Temizle",
      cacheSub: "Gboard, Facebook/Messenger ve /data/fonts önbelleğini sıfırlar",
      cleanBtn: "Temizle",
      revertTitle: "Sistem Stok Emojilerine Dön",
      revertSub: "Aktif yamayı kaldırır ve ROM varsayılanlarını geri getirir",
      revertBtn: "Sıfırla",
      creditsTitle: "Emeği Geçenler & Hakkında",
      creditsSub: "Açık kaynak modül ve üst kaynak font projeleri",
      devLabel: "Geliştirici",
      upstreamLabel: "Emoji Font Kaynakları",
      upstreamSub: "apple-emoji-linux, Google Noto, Twemoji, Blobmoji, OpenMoji, Tossface, One UI ve Fluent topluluk derlemeleri",
      webuiLabel: "WebUI Ekosistemi",
      navHome: "Ana Sayfa",
      navPacks: "Paketler",
      navMethods: "Metotlar",
      navSettings: "Ayarlar",
      recShort: "Öneri",
      recFull: "Önerilen",
      cancelBtn: "İptal",
      applyBtn: "Uygula",
      reapplyBtn: "Tekrar Uygula",
      downloadBtn: "İndir",
      deleteBtn: "Sil",
      workingBtn: "İşleniyor...",
      activeTag: "Aktif",
      savedPrefix: "Kayıtlı",
      noneLabel: "Yok",
      importApplyBtn: "İçe Aktar ve Uygula",
      localFontLabel: "Yerel font dosyası",
      emptyDownloaded: "Henüz indirilen paket yok. Katalog sekmesinden bir paket indirebilirsin.",
      emptyLocal: "/sdcard/Download klasöründe .ttf dosyası bulunamadı. Özel bir emoji .ttf dosyasını oraya atıp tekrar bak.",
      toastCatalogSynced: "Katalog güncellendi ({n} paket)",
      toastCatalogFail: "Uzak katalog alınamadı",
      toastDownloading: "{name} indiriliyor...",
      toastReadyApply: "{name} hazır. Şimdi Uygula'ya bas.",
      toastDeleted: "{name} silindi",
      toastMethodSet: "Metot seçildi. Şimdi bir emoji paketi uygula.",
      toastReapplying: "Aktif paket yeni metotla uygulanıyor...",
      toastRebooting: "Yeniden başlatılıyor...",
      methods: {
        hybrid: {
          name: "Hybrid Fallback",
          short: "Android 15–17 (SDK 35–37)",
          body: "Hem font_fallback.xml hem fonts.xml dosyalarını yamalayıp paketi NotoColorEmoji.ttf ile birlikte bağlar. Android 15, 16 ve 17'deki yeni font mimarisi için hazırlanmıştır.",
          note: "Android 15 ve üzeri AOSP / Pixel ROM'lar için en sorunsuz varsayılan."
        },
        spoof: {
          name: "Direct Spoof",
          short: "Android 10–14 & DenyList",
          body: "XML dosyalarına hiç dokunmadan sistem emoji dosyasının birebir aynı adıyla üstüne biner. DenyList'teki bankacılık veya oyun uygulamaları dosya yolunu kaybetmez.",
          note: "Android 10–14 kullanıyorsan veya XML değişikliğini sevmeyen uygulamalar varsa bunu seç."
        },
        prepend: {
          name: "Safe Prepend",
          short: "Eksik emojide stok yedeği",
          body: "Stok NotoColorEmoji.ttf dosyasına dokunmaz, seçtiğin paketi XML sırasının en başına koyar. Pakette olmayan yeni emojilerde kare çıkmak yerine stok emoji görünür.",
          note: "Blobmoji ve OpenMoji gibi eski veya stilize paketler için idealdir."
        },
        oem_deep: {
          name: "OEM Deep",
          short: "One UI, HyperOS, ColorOS",
          body: "/system ve /product altındaki OEM emoji dosyalarını (SamsungColorEmoji, ColorUniEmoji, MiuiColorEmoji vb.) eşler, XML'i günceller ve GMS font güncellemelerini keser.",
          note: "Standart değişikliğin görmezden gelindiği One UI, HyperOS ve ColorOS cihazlar için."
        }
      }
    },
    ru: {
      previewBanner: "Режим предпросмотра в браузере. Откройте через KernelSU, APatch или KsuWebUI для применения.",
      rebootBanner: "Изменения готовы. Перезагрузите устройство для загрузки эмодзи.",
      rebootBtn: "Перезагрузить",
      liveTitle: "Живой предпросмотр",
      liveSub: "Эмодзи, которые сейчас отображает система",
      testPlaceholder: "Введите или вставьте эмодзи для проверки...",
      metaAndroid: "Android",
      metaMethod: "Метод",
      metaStack: "Стек шрифтов",
      quickTitle: "Быстрые действия",
      quickSub: "Быстрый переход без прокрутки",
      browsePacksTitle: "Пакеты эмодзи",
      browsePacksSub: "Скачать из каталога или импортировать .ttf",
      openBtn: "Открыть",
      checkMethodTitle: "Метод установки",
      changeBtn: "Изменить",
      packsTitle: "Пакеты эмодзи",
      packsSub: "Загрузка по запросу или импорт из /Download",
      syncBtn: "Обновить",
      tabCatalog: "Каталог",
      tabDownloaded: "Загруженные",
      tabLocal: "Локальные .ttf",
      methodsTitle: "Метод установки",
      methodsSub: "Нажмите на метод, чтобы прочитать описание и выбрать",
      detectedTitle: "Окружение системы",
      detectedSub: "Используется для подбора рекомендованного метода",
      oemFontsLabel: "OEM-шрифты эмодзи",
      recommendedLabel: "Рекомендуется",
      prefTitle: "Внешний вид и язык",
      prefSub: "Язык интерфейса и стиль нижней панели",
      langLabel: "Язык",
      dockStyleLabel: "Стиль дока",
      dockStyleSub: "Авто использует Classic Blur на Android 10–11",
      dockAuto: "Авто",
      dockLiquid: "Liquid Glass",
      dockClassic: "Classic Blur",
      maintTitle: "Обслуживание",
      maintSub: "Очистка кэша и возврат стока",
      gmsTitle: "Блокировка шрифтов GMS",
      gmsSub: "Запрещает Play Сервисам сбрасывать эмодзи в /data/fonts",
      cacheTitle: "Очистить кэш эмодзи",
      cacheSub: "Сброс кэша Gboard, Facebook/Messenger и /data/fonts",
      cleanBtn: "Очистить",
      revertTitle: "Вернуть стоковые эмодзи",
      revertSub: "Удаляет активный оверлей и возвращает шрифт прошивки",
      revertBtn: "Сбросить",
      creditsTitle: "О модуле и авторах",
      creditsSub: "Открытый исходный код и источники шрифтов",
      devLabel: "Разработчик",
      upstreamLabel: "Источники шрифтов",
      upstreamSub: "apple-emoji-linux, Google Noto, Twemoji, Blobmoji, OpenMoji, Tossface, сборки One UI и Fluent",
      webuiLabel: "Экосистема WebUI",
      navHome: "Главная",
      navPacks: "Пакеты",
      navMethods: "Методы",
      navSettings: "Настройки",
      recShort: "Рек.",
      recFull: "Рекомендуется",
      cancelBtn: "Отмена",
      applyBtn: "Применить",
      reapplyBtn: "Повторить",
      downloadBtn: "Скачать",
      deleteBtn: "Удалить",
      workingBtn: "Загрузка...",
      activeTag: "Активен",
      savedPrefix: "Сохранён",
      noneLabel: "Нет",
      importApplyBtn: "Импорт и применить",
      localFontLabel: "Локальный файл шрифта",
      emptyDownloaded: "Нет загруженных пакетов. Перейдите в Каталог.",
      emptyLocal: "Файлы .ttf не найдены в /sdcard/Download. Поместите шрифт туда и откройте вкладку снова.",
      toastCatalogSynced: "Каталог обновлён ({n} пак.)",
      toastCatalogFail: "Не удалось синхронизировать каталог",
      toastDownloading: "Загрузка {name}...",
      toastReadyApply: "{name} загружен. Нажмите «Применить».",
      toastDeleted: "Удалено: {name}",
      toastMethodSet: "Метод выбран. Теперь примените пакет эмодзи.",
      toastReapplying: "Повторное применение активного пакета...",
      toastRebooting: "Перезагрузка...",
      methods: {
        hybrid: {
          name: "Hybrid Fallback",
          short: "Android 15–17 (SDK 35–37)",
          body: "Патчит и font_fallback.xml, и fonts.xml, монтируя пакет вместе с NotoColorEmoji.ttf. Создан для Android 15, 16 и 17.",
          note: "Лучший выбор по умолчанию для AOSP / Pixel на Android 15 и выше."
        },
        spoof: {
          name: "Direct Spoof",
          short: "Android 10–14 и DenyList",
          body: "Напрямую подменяет системный файл эмодзи без правки XML. Приложения в DenyList не теряют путь к шрифту и не вылетают.",
          note: "Выбирайте на Android 10–14 или если банковские приложения не любят правки XML."
        },
        prepend: {
          name: "Safe Prepend",
          short: "Резерв стоковых глифов",
          body: "Оставляет стоковый NotoColorEmoji.ttf нетронутым и ставит ваш пакет выше него в XML. Отсутствующие новые эмодзи подтянутся из стока.",
          note: "Отлично подходит для Blobmoji, OpenMoji и других стилизованных наборов."
        },
        oem_deep: {
          name: "OEM Deep",
          short: "One UI, HyperOS, ColorOS",
          body: "Подменяет OEM-шрифты (SamsungColorEmoji, ColorUniEmoji, MiuiColorEmoji и др.) в /system и /product, обновляет XML и блокирует сброс от GMS.",
          note: "Для прошивок One UI, HyperOS и ColorOS, где обычная подмена игнорируется."
        }
      }
    }
  };

  const METHOD_IDS = ["hybrid", "spoof", "prepend", "oem_deep"];
  const PAGES = ["home", "packs", "methods", "settings"];

  const state = {
    isRootWebUI: typeof window.ksu !== "undefined" && typeof window.ksu.exec === "function",
    lang: localStorage.getItem("eh_lang") || "en",
    dockPref: localStorage.getItem("eh_dock") || "auto",
    activePage: "home",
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

  if (!I18N[state.lang]) state.lang = "en";

  let cbSeq = 0;
  let toastTimer = null;

  function t(key, vars = {}) {
    const dict = I18N[state.lang] || I18N.en;
    let str = dict[key] ?? I18N.en[key] ?? key;
    Object.keys(vars).forEach(k => {
      str = str.replace("{" + k + "}", vars[k]);
    });
    return str;
  }

  function methodMeta(id) {
    const dict = (I18N[state.lang] || I18N.en).methods;
    return dict[id] || I18N.en.methods[id];
  }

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
    const cmd = `B=/data/adb/modules/EmojiHub/bin/emojihub.sh; [ -f "$B" ] || B=/data/adb/modules_update/EmojiHub/bin/emojihub.sh; sh "$B" ${quoted}`;
    return await ksuExec(cmd);
  }

  function applyStaticTranslations() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    document.querySelectorAll("#langChoices .choice-pill").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });
    document.querySelectorAll("#dockChoices .choice-pill").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.dock === state.dockPref);
    });
  }

  function applyDockTheme() {
    const sdk = Number(state.status.sdk || 31);
    const useClassic = state.dockPref === "classic" || (state.dockPref === "auto" && sdk > 0 && sdk <= 30);
    document.body.classList.toggle("dock-classic", useClassic);
  }

  function setDockPosition(index, dragX = null) {
    const lens = document.getElementById("dockLens");
    if (dragX !== null) {
      lens.style.transform = `translate3d(${dragX}px, 0, 0) scale(1.14, 1.2)`;
    } else {
      lens.style.transform = `translate3d(${index * 100}%, 0, 0) scale(1)`;
    }
  }

  function switchPage(pageName) {
    if (!PAGES.includes(pageName)) return;
    state.activePage = pageName;
    const idx = PAGES.indexOf(pageName);

    document.querySelectorAll(".page").forEach(p => {
      p.classList.toggle("active", p.dataset.page === pageName);
    });
    document.querySelectorAll(".dock-item").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.nav === pageName);
      btn.classList.remove("hover-target");
    });
    setDockPosition(idx);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setupDockDrag() {
    const dock = document.getElementById("floatingDock");
    const items = Array.from(dock.querySelectorAll(".dock-item"));
    let activePointer = null;
    let dragged = false;
    let startX = 0;
    let targetIndex = 0;

    function getIndexFromClientX(clientX) {
      const rect = dock.getBoundingClientRect();
      const innerLeft = rect.left + 5;
      const innerWidth = rect.width - 10;
      const rel = Math.max(0, Math.min(innerWidth - 1, clientX - innerLeft));
      const slotW = innerWidth / 4;
      const idx = Math.min(3, Math.max(0, Math.floor(rel / slotW)));
      const clampedX = Math.max(0, Math.min(innerWidth - slotW, rel - slotW / 2));
      return { idx, clampedX };
    }

    dock.addEventListener("pointerdown", e => {
      activePointer = e.pointerId;
      startX = e.clientX;
      dragged = false;
      dock.setPointerCapture(e.pointerId);
      const { idx, clampedX } = getIndexFromClientX(e.clientX);
      targetIndex = idx;
      dock.classList.add("dragging");
      setDockPosition(idx, clampedX);
      items.forEach((it, i) => it.classList.toggle("hover-target", i === idx));
    });

    dock.addEventListener("pointermove", e => {
      if (activePointer !== e.pointerId) return;
      if (Math.abs(e.clientX - startX) > 6) dragged = true;
      const { idx, clampedX } = getIndexFromClientX(e.clientX);
      targetIndex = idx;
      setDockPosition(idx, clampedX);
      items.forEach((it, i) => it.classList.toggle("hover-target", i === idx));
    });

    function finishDrag(e) {
      if (activePointer !== e.pointerId) return;
      activePointer = null;
      dock.classList.remove("dragging");
      items.forEach(it => it.classList.remove("hover-target"));
      const { idx } = getIndexFromClientX(e.clientX);
      switchPage(PAGES[dragged ? targetIndex : idx]);
    }

    dock.addEventListener("pointerup", finishDrag);
    dock.addEventListener("pointercancel", e => {
      if (activePointer !== e.pointerId) return;
      activePointer = null;
      dock.classList.remove("dragging");
      items.forEach(it => it.classList.remove("hover-target"));
      setDockPosition(PAGES.indexOf(state.activePage));
    });
  }

  async function loadCatalog(useRemote = false) {
    try {
      const target = useRemote ? REMOTE_CATALOG + "?t=" + Date.now() : "./catalog.json";
      const res = await fetch(target, { cache: "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      if (Array.isArray(data.packs)) {
        state.catalog = data.packs;
        if (useRemote) showToast(t("toastCatalogSynced", { n: data.packs.length }));
      }
    } catch (err) {
      if (useRemote) showToast(t("toastCatalogFail"));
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
      } else if (res.stderr.trim()) {
        showToast(res.stderr.trim().slice(0, 80));
      }
    } catch (err) {
      showToast("Status read failed");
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
    const m = methodMeta(s.active_method);
    const rec = methodMeta(s.recommended);

    document.getElementById("deviceLine").textContent = `${s.device} • SDK ${s.sdk}`;
    document.getElementById("rootBadge").textContent = s.root;
    document.getElementById("activePackBadge").textContent = s.active_pack_name || "System Stock";
    document.getElementById("metaAndroid").textContent = `Android ${s.android} (${s.sdk})`;
    document.getElementById("metaMethod").textContent = m ? m.name : s.active_method;
    document.getElementById("metaStack").textContent = s.has_font_fallback ? "font_fallback.xml" : "fonts.xml";
    document.getElementById("quickMethodHint").textContent = `${m ? m.name : s.active_method} • ${m ? m.short : ""}`;

    const oemList = s.oem_fonts && s.oem_fonts.length ? s.oem_fonts.join(", ") : t("noneLabel");
    document.getElementById("oemFontsValue").textContent = oemList;
    document.getElementById("recommendedValue").textContent = rec ? rec.name : s.recommended;

    document.getElementById("gmsToggle").checked = Boolean(s.gms_block);
    document.getElementById("rebootBanner").classList.toggle("show", Boolean(s.pending_reboot));

    const dlCount = (s.installed_packs || []).length;
    const badge = document.getElementById("packsBadge");
    badge.textContent = String(dlCount);
    badge.classList.toggle("show", dlCount > 0);

    applyDockTheme();
  }

  function renderMethods() {
    const grid = document.getElementById("methodGrid");
    grid.innerHTML = "";
    const s = state.status;

    METHOD_IDS.forEach(id => {
      const m = methodMeta(id);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "method-card" + (s.active_method === id ? " selected" : "");
      const isRec = s.recommended === id;
      btn.innerHTML = `
        <div class="method-top">
          <span class="method-name">${m.name}</span>
          ${isRec ? `<span class="pill-badge rec">${t("recFull")}</span>` : ""}
        </div>
        <span class="method-hint">${m.short}</span>
      `;
      btn.addEventListener("click", () => openMethodModal(id));
      grid.appendChild(btn);
    });
  }

  function openMethodModal(id) {
    const m = methodMeta(id);
    state.pendingMethodId = id;
    document.getElementById("modalTitle").textContent = m.name;
    document.getElementById("modalBody").textContent = m.body;
    document.getElementById("modalNote").textContent = m.note;
    document.getElementById("modalRecBadge").style.display =
      state.status.recommended === id ? "inline-flex" : "none";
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
      showToast(t("toastMethodSet"));
      return;
    }

    if (state.status.active_pack && state.status.active_pack !== "stock") {
      showToast(t("toastReapplying"));
      const res = await runTool(["apply", state.status.active_pack, methodId, state.status.active_pack_name]);
      if (res.errno === 0) {
        showToast(res.stdout.replace(/^OK:/, "").trim());
        await refreshStatus();
      } else {
        showToast(res.stdout.replace(/^ERR:/, "").trim() || "Failed");
      }
    } else {
      state.status.active_method = methodId;
      renderAll();
      showToast(t("toastMethodSet"));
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
        list.innerHTML = `<div class="empty-state">${t("emptyLocal")}</div>`;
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
            <span class="pack-meta">${t("localFontLabel")}</span>
            <button class="btn btn-primary">${t("importApplyBtn")}</button>
          </div>
        `;
        card.querySelector("button").addEventListener("click", async () => {
          const imp = await runTool(["import", file.path]);
          if (imp.errno !== 0 || !imp.stdout.startsWith("OK:")) {
            showToast(imp.stdout.replace(/^ERR:/, "").trim() || "Invalid TTF");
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
          description: t("localFontLabel"),
          size: formatBytes(p.size),
          url: ""
        }));
      items = [...state.catalog.filter(p => installedIds.has(p.id)), ...extras];
      if (!items.length) {
        list.innerHTML = `<div class="empty-state">${t("emptyDownloaded")}</div>`;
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
        buttonsHtml = `<button class="btn" disabled>${t("workingBtn")}</button>`;
      } else if (!installed) {
        buttonsHtml = `<button class="btn btn-primary" data-act="download">${t("downloadBtn")}</button>`;
      } else {
        buttonsHtml = `
          <button class="btn btn-danger" data-act="delete">${t("deleteBtn")}</button>
          <button class="btn btn-primary" data-act="apply">${isActive ? t("reapplyBtn") : t("applyBtn")}</button>
        `;
      }

      card.innerHTML = `
        <div class="pack-header">
          <div>
            <div class="pack-title">${pack.name}</div>
            <div class="pack-desc">${pack.description}</div>
          </div>
          <span class="pill-badge ${isActive ? "active" : ""}">${isActive ? t("activeTag") : pack.tag}</span>
        </div>
        ${previewHtml}
        <div class="pack-actions">
          <span class="pack-meta">${installed ? t("savedPrefix") + " • " + formatBytes(installed.size) : pack.size}</span>
          <div class="btn-group">${buttonsHtml}</div>
        </div>
      `;

      const dlBtn = card.querySelector('[data-act="download"]');
      if (dlBtn) dlBtn.addEventListener("click", () => handleDownload(pack));
      const applyBtn = card.querySelector('[data-act="apply"]');
      if (applyBtn) applyBtn.addEventListener("click", () => handleApply(pack));
      const delBtn = card.querySelector('[data-act="delete"]');
      if (delBtn) delBtn.addEventListener("click", () => handleDelete(pack));

      list.appendChild(card);
    });
  }

  async function handleDownload(pack) {
    if (!state.isRootWebUI) {
      showToast(t("previewBanner"));
      return;
    }
    state.busyPackId = pack.id;
    renderPacks();
    showToast(t("toastDownloading", { name: pack.name }));
    try {
      const res = await runTool(["download", pack.id, pack.url]);
      if (res.errno === 0) {
        showToast(t("toastReadyApply", { name: pack.name }));
      } else {
        showToast(res.stdout.replace(/^ERR:/, "").trim() || "Download failed");
      }
    } finally {
      state.busyPackId = null;
      await refreshStatus();
    }
  }

  async function handleApply(pack) {
    if (!state.isRootWebUI) return;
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
    showToast(t("toastDeleted", { name: pack.name }));
    await refreshStatus();
  }

  function renderAll() {
    applyStaticTranslations();
    renderHeader();
    renderMethods();
    renderPacks();
  }

  // Tabs inside Packs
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

  // Quick action shortcuts
  document.getElementById("goPacksBtn").addEventListener("click", () => switchPage("packs"));
  document.getElementById("goMethodsBtn").addEventListener("click", () => switchPage("methods"));

  // Language & Dock Style choices
  document.querySelectorAll("#langChoices .choice-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.lang;
      localStorage.setItem("eh_lang", state.lang);
      renderAll();
    });
  });

  document.querySelectorAll("#dockChoices .choice-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      state.dockPref = btn.dataset.dock;
      localStorage.setItem("eh_dock", state.dockPref);
      renderAll();
    });
  });

  // Modal & Actions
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
    if (!state.isRootWebUI) return;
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
    showToast(t("toastRebooting"));
    await runTool(["reboot"]);
  });

  setupDockDrag();
  setDockPosition(0);

  (async () => {
    await loadCatalog(false);
    await refreshStatus();
  })();
})();
