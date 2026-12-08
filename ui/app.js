(() => {
  const REMOTE_CATALOG = "https://raw.githubusercontent.com/cq61tech/EmojiHub/main/ui/catalog.json";

  const ICONS = {
    alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
    terminal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    keyboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10"/></svg>'
  };

  const I18N = {
    en: {
      previewBanner: "Browser preview mode. Launch from Action in Magisk, KernelSU, or APatch.",
      safeModeBanner: "Crash protection triggered: SystemUI restarted 5 times in a row. All features were turned off. Apply a pack again to re-enable.",
      okBtn: "OK",
      rebootBanner: "Changes staged. Reboot to apply the new emoji font.",
      rebootBtn: "Reboot",
      liveTitle: "Emoji Test",
      testPlaceholder: "Type or paste emojis here...",
      metaAndroid: "Android",
      metaMethod: "Method",
      metaStack: "Font Stack",
      browsePacksTitle: "Emoji Packs",
      browsePacksSub: "Catalog & local .ttf import",
      openBtn: "Open",
      checkMethodTitle: "Install Method",
      changeBtn: "Change",
      packsTitle: "Emoji Packs",
      packsSub: "On-demand downloads & /Download .ttf",
      syncBtn: "Sync",
      tabCatalog: "Catalog",
      tabDownloaded: "Downloaded",
      tabLocal: "Local .ttf",
      methodsTitle: "Install Method",
      methodsSub: "Tap a method to inspect and apply",
      oemFontsLabel: "OEM Emoji Fonts",
      recommendedLabel: "Recommended",
      prefTitle: "Preferences",
      langLabel: "Language",
      dockStyleLabel: "Dock Style",
      dockStyleSub: "Auto uses Classic Blur on Android 10–11",
      dockAuto: "Auto",
      dockLiquid: "Liquid Glass",
      dockClassic: "Classic Blur",
      maintTitle: "Maintenance",
      gmsTitle: "Block GMS Font Updates",
      gmsSub: "Prevents Play Services overrides in /data/fonts & opentype",
      cacheTitle: "Clear Emoji Caches",
      cacheSub: "Gboard, Facebook/Messenger, GMS opentype & /data/fonts",
      cleanBtn: "Clean",
      revertTitle: "Revert to System Stock",
      revertSub: "Removes overlay and restores ROM emojis",
      revertBtn: "Revert",
      creditsTitle: "Credits",
      devLabel: "Developer",
      upstreamLabel: "Font Sources",
      upstreamSub: "apple-emoji-linux, Google Noto, Twemoji, Blobmoji, OpenMoji, Tossface, One UI & Fluent community builds",
      webuiLabel: "WebUI Runtime",
      navHome: "Home",
      navPacks: "Packs",
      navMethods: "Methods",
      navSettings: "Settings",
      recFull: "Recommended",
      cancelBtn: "Cancel",
      applyBtn: "Apply",
      reapplyBtn: "Re-apply",
      downloadBtn: "Download",
      deleteBtn: "Delete",
      workingBtn: "Working...",
      connectingLabel: "Connecting...",
      downloadingLabel: "Downloading",
      cancelledToast: "Download cancelled",
      activeTag: "Active",
      savedPrefix: "Saved",
      noneLabel: "None",
      importApplyBtn: "Import & Apply",
      localFontLabel: "Local font file",
      emptyDownloaded: "No packs downloaded yet.",
      emptyLocal: "No .ttf files found in /sdcard/Download.",
      toastCatalogSynced: "Catalog synced ({n} packs)",
      toastCatalogFail: "Could not sync remote catalog",
      toastDownloading: "Downloading {name}...",
      toastReadyApply: "{name} ready. Tap Apply.",
      toastDeleted: "Deleted {name}",
      toastMethodSet: "Method selected. Apply any pack to stage it.",
      toastReapplying: "Re-applying active pack...",
      toastRebooting: "Rebooting...",
      warnKicker: "IMPORTANT — READ FIRST",
      warnTitle: "Emojis didn't change after reboot?",
      warnIntro: "KernelSU and SuSFS strip module mounts from normal apps by default. If you still see stock emojis (or they only change in your keyboard), fix these:",
      warnKsuTitle: "KernelSU: Unmount modules",
      warnKsuDesc: "Open KSU Settings and turn OFF <code>Unmount modules by default</code>, then reboot. Only keep unmount ON manually for banking or root-checking apps.",
      warnSusTitle: "SuSFS (susfs4ksu)",
      warnSusBadge: "Detected: auto_try_umount=1",
      warnSusDesc: "Set <code>auto_try_umount=0</code> in <code>/data/adb/susfs4ksu/config.sh</code> (or SuSFS WebUI) and reboot. When set to 1, it unmounts the font for every non-root app.",
      warnMetaTitle: "OverlayFS metamodule",
      warnMetaDesc: "On newer KernelSU versions, install <code>meta-overlayfs</code> or <code>meta-overlayfsx</code>. EmojiHub auto-syncs the metamodule image and falls back to bind-mount if none is installed.",
      warnGmsTitle: "Gboard / GMS EmojiCompat",
      warnGmsDesc: "If Gboard still falls back to default emojis, turn ON <code>Block GMS Font Updates</code> and tap <code>Clear Emoji Caches</code> in Settings to wipe <code>Noto_COLR_Emoji_Compat</code>.",
      applyModalSub: "IMPORTANT NOTICE",
      applyModalTitle: "Please read the warning on Home",
      applyModalBody: "{name} is staged and ready for reboot.",
      applyModalHint: "Using KernelSU or SuSFS? Check the warning card on the Home screen before rebooting — unmount rules can hide the new emoji font in normal apps.",
      applyModalReadBtn: "Read Warning on Home",
      applyModalRebootBtn: "Reboot Now",
      applyModalCloseBtn: "Close",
      methods: {
        hybrid: {
          name: "Hybrid Fallback",
          short: "Android 15–17 (SDK 35–37)",
          body: "Replaces NotoColorEmoji.ttf directly for Android 15–17 font_fallback.xml, clears GMS/Gboard caches, syncs metamodule images, and uses a bind-mount fallback if no metamodule is installed.",
          note: "Default choice for AOSP and Pixel ROMs on Android 15+."
        },
        spoof: {
          name: "Direct Spoof",
          short: "Android 10–14 & DenyList",
          body: "Replaces the system emoji filename directly without editing XML files. Apps behind DenyList keep finding the exact stock path.",
          note: "Pick this on Android 10–14 or if banking apps dislike XML edits."
        },
        prepend: {
          name: "Safe Prepend",
          short: "Fallback to stock glyphs",
          body: "Keeps stock NotoColorEmoji.ttf untouched and puts the selected pack ahead of it in XML order. Requires Magisk or a KernelSU metamodule.",
          note: "Useful for older or stylized sets like Blobmoji and OpenMoji."
        },
        oem_deep: {
          name: "OEM Deep",
          short: "One UI, HyperOS, ColorOS",
          body: "Maps OEM emoji files (SamsungColorEmoji, ColorUniEmoji, MiuiColorEmoji, etc.) across /system and /product and blocks GMS dynamic overrides.",
          note: "Use on stock OEM skins where standard NotoColorEmoji replacement gets ignored."
        }
      }
    },
    tr: {
      previewBanner: "Tarayıcı önizleme modu. Magisk, KernelSU veya APatch içinden Aksiyon ile aç.",
      safeModeBanner: "Çökme koruması devrede: SystemUI art arda 5 kez yeniden başladı. Tüm özellikler kapatıldı; tekrar açmak için bir paket uygula.",
      okBtn: "Tamam",
      rebootBanner: "Değişiklikler hazır. Yeni emojiler için yeniden başlat.",
      rebootBtn: "Yeniden Başlat",
      liveTitle: "Emoji Testi",
      testPlaceholder: "Emoji yaz veya yapıştır...",
      metaAndroid: "Android",
      metaMethod: "Metot",
      metaStack: "Font Yapısı",
      browsePacksTitle: "Emoji Paketleri",
      browsePacksSub: "Katalog ve yerel .ttf içe aktarma",
      openBtn: "Aç",
      checkMethodTitle: "Kurulum Metodu",
      changeBtn: "Değiştir",
      packsTitle: "Emoji Paketleri",
      packsSub: "İsteğe bağlı indirme ve /Download .ttf",
      syncBtn: "Yenile",
      tabCatalog: "Katalog",
      tabDownloaded: "İndirilenler",
      tabLocal: "Yerel .ttf",
      methodsTitle: "Kurulum Metodu",
      methodsSub: "Açıklamayı görmek ve seçmek için dokun",
      oemFontsLabel: "OEM Emoji Dosyaları",
      recommendedLabel: "Önerilen",
      prefTitle: "Tercihler",
      langLabel: "Dil",
      dockStyleLabel: "Dock Stili",
      dockStyleSub: "Otomatik mod Android 10–11 için Klasik Blur kullanır",
      dockAuto: "Otomatik",
      dockLiquid: "Liquid Glass",
      dockClassic: "Klasik Blur",
      maintTitle: "Bakım",
      gmsTitle: "GMS Font Güncellemelerini Engelle",
      gmsSub: "Play Hizmetlerinin /data/fonts ve opentype üzerine yazmasını durdurur",
      cacheTitle: "Emoji Önbelleklerini Temizle",
      cacheSub: "Gboard, Facebook/Messenger, GMS opentype ve /data/fonts",
      cleanBtn: "Temizle",
      revertTitle: "Sistem Stok Emojilerine Dön",
      revertSub: "Aktif yamayı siler ve ROM varsayılanına döner",
      revertBtn: "Sıfırla",
      creditsTitle: "Emeği Geçenler",
      devLabel: "Geliştirici",
      upstreamLabel: "Font Kaynakları",
      upstreamSub: "apple-emoji-linux, Google Noto, Twemoji, Blobmoji, OpenMoji, Tossface, One UI ve Fluent topluluk derlemeleri",
      webuiLabel: "WebUI Altyapısı",
      navHome: "Ana Sayfa",
      navPacks: "Paketler",
      navMethods: "Metotlar",
      navSettings: "Ayarlar",
      recFull: "Önerilen",
      cancelBtn: "İptal",
      applyBtn: "Uygula",
      reapplyBtn: "Tekrar Uygula",
      downloadBtn: "İndir",
      deleteBtn: "Sil",
      workingBtn: "İşleniyor...",
      connectingLabel: "Bağlanıyor...",
      downloadingLabel: "İndiriliyor",
      cancelledToast: "İndirme iptal edildi",
      activeTag: "Aktif",
      savedPrefix: "Kayıtlı",
      noneLabel: "Yok",
      importApplyBtn: "İçe Aktar ve Uygula",
      localFontLabel: "Yerel font dosyası",
      emptyDownloaded: "Henüz indirilen paket yok.",
      emptyLocal: "/sdcard/Download içinde .ttf dosyası bulunamadı.",
      toastCatalogSynced: "Katalog güncellendi ({n} paket)",
      toastCatalogFail: "Uzak katalog alınamadı",
      toastDownloading: "{name} indiriliyor...",
      toastReadyApply: "{name} hazır. Şimdi Uygula'ya bas.",
      toastDeleted: "{name} silindi",
      toastMethodSet: "Metot seçildi. Uygulamak için bir paket seç.",
      toastReapplying: "Aktif paket yeni metotla uygulanıyor...",
      toastRebooting: "Yeniden başlatılıyor...",
      warnKicker: "ÖNEMLİ — MUTLAKA OKU",
      warnTitle: "Yeniden başlatınca emojiler değişmedi mi?",
      warnIntro: "KernelSU ve SuSFS varsayılan olarak modül mount'larını normal uygulamalardan söker. Emojiler stok kalıyorsa (veya sadece klavyede değişiyorsa) şunları yap:",
      warnKsuTitle: "KernelSU: Modülleri ayırma",
      warnKsuDesc: "KSU Ayarlar'dan <code>Varsayılan olarak modülleri ayır</code> ayarını KAPAT ve yeniden başlat. Modül ayırmayı sadece banka / root kontrolü yapan uygulamalarda özel profilden açık bırak.",
      warnSusTitle: "SuSFS (susfs4ksu)",
      warnSusBadge: "Açık tespit edildi: auto_try_umount=1",
      warnSusDesc: "<code>/data/adb/susfs4ksu/config.sh</code> (veya SuSFS arayüzü) içinden <code>auto_try_umount=0</code> yapıp yeniden başlat. 1 kalırsa tüm normal uygulamalardan fontu geri ayırır.",
      warnMetaTitle: "OverlayFS metamodülü",
      warnMetaDesc: "Güncel KernelSU sürümlerinde <code>meta-overlayfs</code> veya <code>meta-overlayfsx</code> kurulu olsun. EmojiHub imajı otomatik eşitler; kurulu değilse bind-mount yedeğini kullanır.",
      warnGmsTitle: "Gboard / GMS EmojiCompat",
      warnGmsDesc: "Gboard hâlâ varsayılan emojilere dönüyorsa Ayarlar'dan <code>GMS Font Güncellemelerini Engelle</code> aç ve <code>Emoji Önbelleklerini Temizle</code> butonuna bas (<code>Noto_COLR_Emoji_Compat</code> silinir).",
      applyModalSub: "ÖNEMLİ UYARI",
      applyModalTitle: "Ana ekrandaki uyarıyı mutlaka oku",
      applyModalBody: "{name} yeniden başlatma için hazırlandı.",
      applyModalHint: "KernelSU veya SuSFS kullanıyorsan yeniden başlatmadan önce Ana Sayfa'daki uyarı kartına göz at — modül ayırma ayarları açıkken normal uygulamalar stok emojide kalır.",
      applyModalReadBtn: "Ana Ekrandaki Uyarıyı Oku",
      applyModalRebootBtn: "Yeniden Başlat",
      applyModalCloseBtn: "Kapat",
      methods: {
        hybrid: {
          name: "Hybrid Fallback",
          short: "Android 15–17 (SDK 35–37)",
          body: "Android 15–17 font_fallback.xml için NotoColorEmoji.ttf üzerine yazar, GMS/Gboard önbelleğini temizler, metamodül imajını eşitler ve metamodül yoksa otomatik bind-mount ile bağlar.",
          note: "Android 15+ AOSP / Pixel ROM'lar için varsayılan seçenek."
        },
        spoof: {
          name: "Direct Spoof",
          short: "Android 10–14 & DenyList",
          body: "XML dosyalarına dokunmadan doğrudan sistem emoji dosya adının üstüne biner. DenyList'teki uygulamalar stok dosya yolunu kaybetmez.",
          note: "Android 10–14 kullanıyorsan veya XML değişikliğini sevmeyen uygulamalar varsa bunu seç."
        },
        prepend: {
          name: "Safe Prepend",
          short: "Eksik emojide stok yedeği",
          body: "Stok NotoColorEmoji.ttf dosyasını korur, seçtiğin paketi XML'de en üste koyar. Magisk veya KernelSU metamodülü gerektirir.",
          note: "Blobmoji ve OpenMoji gibi stilize veya eski paketler için uygundur."
        },
        oem_deep: {
          name: "OEM Deep",
          short: "One UI, HyperOS, ColorOS",
          body: "/system ve /product içindeki OEM emoji dosyalarını (SamsungColorEmoji, ColorUniEmoji, MiuiColorEmoji vb.) eşler ve GMS üzerine yazmasını keser.",
          note: "Standart değişikliğin çalışmadığı stok OEM arayüzleri içindir."
        }
      }
    },
    ru: {
      previewBanner: "Режим предпросмотра. Откройте через кнопку «Действие» в Magisk, KernelSU или APatch.",
      safeModeBanner: "Сработала защита от сбоев: SystemUI перезапустился 5 раз подряд. Все функции отключены. Примените пакет снова для включения.",
      okBtn: "ОК",
      rebootBanner: "Изменения готовы. Перезагрузите устройство.",
      rebootBtn: "Перезагрузить",
      liveTitle: "Тест эмодзи",
      testPlaceholder: "Введите или вставьте эмодзи...",
      metaAndroid: "Android",
      metaMethod: "Метод",
      metaStack: "Стек шрифтов",
      browsePacksTitle: "Пакеты эмодзи",
      browsePacksSub: "Каталог и импорт .ttf",
      openBtn: "Открыть",
      checkMethodTitle: "Метод установки",
      changeBtn: "Изменить",
      packsTitle: "Пакеты эмодзи",
      packsSub: "Загрузка по запросу и /Download .ttf",
      syncBtn: "Обновить",
      tabCatalog: "Каталог",
      tabDownloaded: "Загруженные",
      tabLocal: "Локальные .ttf",
      methodsTitle: "Метод установки",
      methodsSub: "Нажмите на метод для описания и выбора",
      oemFontsLabel: "OEM-шрифты эмодзи",
      recommendedLabel: "Рекомендуется",
      prefTitle: "Настройки",
      langLabel: "Язык",
      dockStyleLabel: "Стиль дока",
      dockStyleSub: "Авто использует Classic Blur на Android 10–11",
      dockAuto: "Авто",
      dockLiquid: "Liquid Glass",
      dockClassic: "Classic Blur",
      maintTitle: "Обслуживание",
      gmsTitle: "Блокировка шрифтов GMS",
      gmsSub: "Запрещает сброс эмодзи через /data/fonts и opentype",
      cacheTitle: "Очистить кэш эмодзи",
      cacheSub: "Gboard, Facebook/Messenger, GMS opentype и /data/fonts",
      cleanBtn: "Очистить",
      revertTitle: "Вернуть стоковые эмодзи",
      revertSub: "Удаляет оверлей и возвращает шрифт прошивки",
      revertBtn: "Сбросить",
      creditsTitle: "О модуле",
      devLabel: "Разработчик",
      upstreamLabel: "Источники шрифтов",
      upstreamSub: "apple-emoji-linux, Google Noto, Twemoji, Blobmoji, OpenMoji, Tossface, сборки One UI и Fluent",
      webuiLabel: "Среда WebUI",
      navHome: "Главная",
      navPacks: "Пакеты",
      navMethods: "Методы",
      navSettings: "Настройки",
      recFull: "Рекомендуется",
      cancelBtn: "Отмена",
      applyBtn: "Применить",
      reapplyBtn: "Повторить",
      downloadBtn: "Скачать",
      deleteBtn: "Удалить",
      workingBtn: "Загрузка...",
      connectingLabel: "Подключение...",
      downloadingLabel: "Загрузка",
      cancelledToast: "Загрузка отменена",
      activeTag: "Активен",
      savedPrefix: "Сохранён",
      noneLabel: "Нет",
      importApplyBtn: "Импорт и применить",
      localFontLabel: "Локальный файл шрифта",
      emptyDownloaded: "Нет загруженных пакетов.",
      emptyLocal: "Файлы .ttf не найдены в /sdcard/Download.",
      toastCatalogSynced: "Каталог обновлён ({n} пак.)",
      toastCatalogFail: "Не удалось синхронизировать каталог",
      toastDownloading: "Загрузка {name}...",
      toastReadyApply: "{name} загружен. Нажмите «Применить».",
      toastDeleted: "Удалено: {name}",
      toastMethodSet: "Метод выбран. Примените любой пакет.",
      toastReapplying: "Повторное применение пакета...",
      toastRebooting: "Перезагрузка...",
      warnKicker: "ВАЖНО — ПРОЧИТАЙТЕ",
      warnTitle: "Эмодзи не изменились после перезагрузки?",
      warnIntro: "KernelSU и SuSFS по умолчанию скрывают монтирования от обычных приложений. Если остались стоковые эмодзи (или они сменились только в клавиатуре), проверьте:",
      warnKsuTitle: "KernelSU: размонтирование модулей",
      warnKsuDesc: "В настройках KSU отключите <code>Unmount modules by default</code> и перезагрузитесь. Оставьте размонтирование вручную только для банков и приложений с проверкой root.",
      warnSusTitle: "SuSFS (susfs4ksu)",
      warnSusBadge: "Включено: auto_try_umount=1",
      warnSusDesc: "Поставьте <code>auto_try_umount=0</code> в <code>/data/adb/susfs4ksu/config.sh</code> (или в SuSFS WebUI) и перезагрузитесь — иначе шрифт отключается для всех обычных приложений.",
      warnMetaTitle: "Метамодуль OverlayFS",
      warnMetaDesc: "В новых версиях KernelSU установите <code>meta-overlayfs</code> или <code>meta-overlayfsx</code>. EmojiHub сам синхронизирует образ метамодуля и использует bind-mount при его отсутствии.",
      warnGmsTitle: "Gboard / GMS EmojiCompat",
      warnGmsDesc: "Если Gboard всё ещё возвращает стандартные эмодзи, включите <code>Блокировка шрифтов GMS</code> и нажмите <code>Очистить кэш эмодзи</code> в Настройках.",
      applyModalSub: "ВАЖНОЕ ПРЕДУПРЕЖДЕНИЕ",
      applyModalTitle: "Прочитайте предупреждение на Главной",
      applyModalBody: "{name} подготовлен к перезагрузке.",
      applyModalHint: "Используете KernelSU или SuSFS? Перед перезагрузкой откройте предупреждение на Главной — иначе правила umount скроют новый шрифт в приложениях.",
      applyModalReadBtn: "Открыть предупреждение",
      applyModalRebootBtn: "Перезагрузить",
      applyModalCloseBtn: "Закрыть",
      methods: {
        hybrid: {
          name: "Hybrid Fallback",
          short: "Android 15–17 (SDK 35–37)",
          body: "Заменяет NotoColorEmoji.ttf для font_fallback.xml, очищает кэш GMS/Gboard, синхронизирует метамодуль и использует bind-mount при его отсутствии.",
          note: "Оптимальный выбор для AOSP / Pixel на Android 15+."
        },
        spoof: {
          name: "Direct Spoof",
          short: "Android 10–14 и DenyList",
          body: "Подменяет системный файл эмодзи напрямую без правки XML. Приложения в DenyList не теряют путь к шрифту.",
          note: "Для Android 10–14 или при проблемах с XML."
        },
        prepend: {
          name: "Safe Prepend",
          short: "Резерв стоковых глифов",
          body: "Оставляет стоковый NotoColorEmoji.ttf и ставит выбранный пакет выше в XML. Требуется Magisk или метамодуль KernelSU.",
          note: "Хорошо подходит для Blobmoji и OpenMoji."
        },
        oem_deep: {
          name: "OEM Deep",
          short: "One UI, HyperOS, ColorOS",
          body: "Подменяет OEM-шрифты (SamsungColorEmoji, ColorUniEmoji, MiuiColorEmoji и др.) в /system и /product и блокирует сброс GMS.",
          note: "Для прошивок One UI, HyperOS и ColorOS."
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
      safe_mode: false,
      mounted: false,
      susfs_umount: false,
      has_font_fallback: true,
      oem_fonts: [],
      installed_packs: []
    },
    catalog: [],
    localDownloads: [],
    activeTab: "catalog",
    pendingMethodId: null,
    busyPackId: null,
    lastAppliedPackName: "",
    dl: {
      active: false,
      packId: null,
      packName: "",
      percent: 0,
      downloaded: 0,
      total: 0
    }
  };

  if (!I18N[state.lang]) state.lang = "en";

  let cbSeq = 0;
  let toastTimer = null;
  let pollTimer = null;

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
    if (!bytes) return "0 KB";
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

  function ensureWarnUI() {
    if (!document.getElementById("homeWarnCard")) {
      const homePage = document.querySelector('.page[data-page="home"]');
      if (homePage) {
        const card = document.createElement("section");
        card.id = "homeWarnCard";
        card.className = "eh-warn-card";
        const firstCard = homePage.querySelector(".card");
        if (firstCard && firstCard.nextSibling) {
          homePage.insertBefore(card, firstCard.nextSibling);
        } else {
          homePage.appendChild(card);
        }
      }
    }

    if (!document.getElementById("applyWarnModal")) {
      const modal = document.createElement("div");
      modal.id = "applyWarnModal";
      modal.className = "eh-warn-modal";
      modal.innerHTML = `
        <div class="eh-warn-sheet" role="dialog" aria-modal="true">
          <div class="eh-warn-sheet-top">
            <div class="eh-warn-sheet-badge">${ICONS.alert}</div>
            <div>
              <div class="eh-warn-sheet-sub" id="applyWarnSub"></div>
              <div class="eh-warn-sheet-title" id="applyWarnTitle"></div>
            </div>
          </div>
          <p class="eh-warn-sheet-body" id="applyWarnBody"></p>
          <div class="eh-warn-sheet-hint" id="applyWarnHint"></div>
          <div class="eh-warn-sheet-actions">
            <button type="button" class="btn btn-warn" id="applyWarnReadBtn"></button>
            <div class="eh-warn-sheet-row">
              <button type="button" class="btn btn-primary" id="applyWarnRebootBtn"></button>
              <button type="button" class="btn" id="applyWarnCloseBtn"></button>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(modal);

      modal.addEventListener("click", e => {
        if (e.target === modal) closeApplyWarnModal();
      });
      document.getElementById("applyWarnCloseBtn").addEventListener("click", closeApplyWarnModal);
      document.getElementById("applyWarnReadBtn").addEventListener("click", () => {
        closeApplyWarnModal();
        switchPage("home");
        setTimeout(() => {
          const card = document.getElementById("homeWarnCard");
          if (card) {
            card.scrollIntoView({ behavior: "smooth", block: "center" });
            card.classList.remove("warn-pulse");
            void card.offsetWidth;
            card.classList.add("warn-pulse");
          }
        }, 120);
      });
      document.getElementById("applyWarnRebootBtn").addEventListener("click", async () => {
        closeApplyWarnModal();
        if (!state.isRootWebUI) return;
        showToast(t("toastRebooting"));
        await runTool(["reboot"]);
      });
    }
  }

  function renderHomeWarning() {
    ensureWarnUI();
    const card = document.getElementById("homeWarnCard");
    if (!card) return;
    const susfsHot = Boolean(state.status.susfs_umount);

    card.innerHTML = `
      <div class="eh-warn-head">
        <div class="eh-warn-icon">${ICONS.alert}</div>
        <div class="eh-warn-head-text">
          <span class="eh-warn-kicker">${t("warnKicker")}</span>
          <span class="eh-warn-title">${t("warnTitle")}</span>
        </div>
      </div>
      <p class="eh-warn-intro">${t("warnIntro")}</p>
      <div class="eh-warn-list">
        <div class="eh-warn-row">
          <div class="eh-warn-row-ico">${ICONS.shield}</div>
          <div class="eh-warn-row-body">
            <div class="eh-warn-row-top">
              <span class="eh-warn-row-title">${t("warnKsuTitle")}</span>
            </div>
            <div class="eh-warn-row-desc">${t("warnKsuDesc")}</div>
          </div>
        </div>
        <div class="eh-warn-row ${susfsHot ? "is-alert" : ""}">
          <div class="eh-warn-row-ico">${ICONS.terminal}</div>
          <div class="eh-warn-row-body">
            <div class="eh-warn-row-top">
              <span class="eh-warn-row-title">${t("warnSusTitle")}</span>
              ${susfsHot ? `<span class="eh-warn-pill-red">${t("warnSusBadge")}</span>` : ""}
            </div>
            <div class="eh-warn-row-desc">${t("warnSusDesc")}</div>
          </div>
        </div>
        <div class="eh-warn-row">
          <div class="eh-warn-row-ico">${ICONS.layers}</div>
          <div class="eh-warn-row-body">
            <div class="eh-warn-row-top">
              <span class="eh-warn-row-title">${t("warnMetaTitle")}</span>
            </div>
            <div class="eh-warn-row-desc">${t("warnMetaDesc")}</div>
          </div>
        </div>
        <div class="eh-warn-row">
          <div class="eh-warn-row-ico">${ICONS.keyboard}</div>
          <div class="eh-warn-row-body">
            <div class="eh-warn-row-top">
              <span class="eh-warn-row-title">${t("warnGmsTitle")}</span>
            </div>
            <div class="eh-warn-row-desc">${t("warnGmsDesc")}</div>
          </div>
        </div>
      </div>
    `;

    updateApplyWarnTexts();
  }

  function updateApplyWarnTexts() {
    const sub = document.getElementById("applyWarnSub");
    if (!sub) return;
    sub.textContent = t("applyModalSub");
    document.getElementById("applyWarnTitle").textContent = t("applyModalTitle");
    document.getElementById("applyWarnBody").textContent = t("applyModalBody", {
      name: state.lastAppliedPackName || state.status.active_pack_name || "Emoji pack"
    });
    document.getElementById("applyWarnHint").textContent = t("applyModalHint");
    document.getElementById("applyWarnReadBtn").textContent = t("applyModalReadBtn");
    document.getElementById("applyWarnRebootBtn").textContent = t("applyModalRebootBtn");
    document.getElementById("applyWarnCloseBtn").textContent = t("applyModalCloseBtn");
  }

  function openApplyWarnModal(packName) {
    ensureWarnUI();
    state.lastAppliedPackName = packName;
    updateApplyWarnTexts();
    document.getElementById("applyWarnModal").classList.add("open");
  }

  function closeApplyWarnModal() {
    const modal = document.getElementById("applyWarnModal");
    if (modal) modal.classList.remove("open");
  }

  function applyStaticTranslations() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    document.querySelectorAll("#langChoices .chip").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });
    document.querySelectorAll("#dockChoices .chip").forEach(btn => {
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
      lens.style.transform = `translate3d(${dragX}px, 0, 0) scale(1.08, 1.12)`;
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
      const innerLeft = rect.left + 4;
      const innerWidth = rect.width - 8;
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
    document.getElementById("safeModeBanner").classList.toggle("show", Boolean(s.safe_mode));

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
      btn.className = "method-item" + (s.active_method === id ? " selected" : "");
      const isRec = s.recommended === id;
      btn.innerHTML = `
        <div class="method-top">
          <span class="method-name">${m.name}</span>
          ${isRec ? `<span class="tag accent">${t("recFull")}</span>` : ""}
        </div>
        <span class="method-sub">${m.short}</span>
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
      const packName = state.status.active_pack_name;
      const res = await runTool(["apply", state.status.active_pack, methodId, packName]);
      if (res.errno === 0 && res.stdout.startsWith("OK:")) {
        await refreshStatus();
        openApplyWarnModal(packName);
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

  function updateDownloadDOM() {
    const pctEl = document.getElementById("activeDlPct");
    const bytesEl = document.getElementById("activeDlBytes");
    const fillEl = document.getElementById("activeDlFill");
    if (!pctEl || !bytesEl || !fillEl) return;

    const { downloaded, total, percent } = state.dl;
    if (total > 0) {
      pctEl.textContent = `${t("downloadingLabel")} ${percent}%`;
      bytesEl.textContent = `${formatBytes(downloaded)} / ${formatBytes(total)}`;
      fillEl.classList.remove("indeterminate");
      fillEl.style.width = `${percent}%`;
    } else if (downloaded > 0) {
      pctEl.textContent = `${t("downloadingLabel")}...`;
      bytesEl.textContent = formatBytes(downloaded);
      fillEl.classList.add("indeterminate");
      fillEl.style.width = "";
    } else {
      pctEl.textContent = t("connectingLabel");
      bytesEl.textContent = "";
      fillEl.classList.add("indeterminate");
      fillEl.style.width = "";
    }
  }

  function stopDownloadPoll() {
    if (pollTimer) {
      clearInterval(pollTimer);
      pollTimer = null;
    }
  }

  function startDownloadPoll() {
    stopDownloadPoll();
    pollTimer = setInterval(async () => {
      if (!state.dl.active) {
        stopDownloadPoll();
        return;
      }
      try {
        const res = await runTool(["download_progress"]);
        if (res.errno !== 0 || !res.stdout.trim()) return;
        const p = JSON.parse(res.stdout.trim());

        if (p.state === "downloading") {
          state.dl.downloaded = Number(p.downloaded || 0);
          state.dl.total = Number(p.total || 0);
          state.dl.percent = Number(p.percent || 0);
          updateDownloadDOM();
        } else if (p.state === "done") {
          const name = state.dl.packName || p.pack;
          stopDownloadPoll();
          state.dl.active = false;
          state.dl.packId = null;
          showToast(t("toastReadyApply", { name }));
          await refreshStatus();
        } else if (p.state === "error") {
          stopDownloadPoll();
          state.dl.active = false;
          state.dl.packId = null;
          showToast(p.error || "Download failed");
          renderPacks();
        } else {
          stopDownloadPoll();
          state.dl.active = false;
          state.dl.packId = null;
          renderPacks();
        }
      } catch (err) {
        // retry on next tick
      }
    }, 350);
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
        card.className = "pack-item";
        card.innerHTML = `
          <div class="pack-top">
            <div>
              <div class="pack-name">${file.name}</div>
              <div class="pack-desc">${file.path}</div>
            </div>
            <span class="tag">${formatBytes(file.size)}</span>
          </div>
          <div class="pack-foot">
            <span class="pack-size">${t("localFontLabel")}</span>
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
          await refreshStatus();
          if (app.errno === 0 && app.stdout.startsWith("OK:")) {
            openApplyWarnModal(niceName);
          } else {
            showToast((app.stdout || "Failed").replace(/^(OK|ERR):/, "").trim());
          }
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
      const isDownloadingThis = state.dl.active && state.dl.packId === pack.id;
      const isBusy = state.busyPackId === pack.id;
      const anyBusy = state.dl.active || Boolean(state.busyPackId);

      const card = document.createElement("div");
      card.className = "pack-item" + (isActive ? " is-active" : "");

      const previewHtml = `
        <div class="preview-strip">
          <img src="previews/${pack.id}.png" alt="${pack.name} preview"
               onerror="this.style.display='none';this.nextElementSibling.style.display='block';" />
          <span class="preview-fallback" style="display:none">${pack.name} • ${pack.tag}</span>
        </div>
      `;

      let footerHtml = "";
      if (isDownloadingThis) {
        footerHtml = `
          <div class="dl-progress-wrap">
            <div class="dl-progress-head">
              <span class="dl-pct" id="activeDlPct">${t("connectingLabel")}</span>
              <span class="dl-bytes" id="activeDlBytes"></span>
            </div>
            <div class="dl-track">
              <div class="dl-fill indeterminate" id="activeDlFill"></div>
            </div>
            <div class="pack-foot" style="margin-top:2px">
              <span class="pack-size">${pack.size}</span>
              <button class="btn btn-danger" data-act="cancel">${t("cancelBtn")}</button>
            </div>
          </div>
        `;
      } else {
        let buttonsHtml = "";
        if (isBusy) {
          buttonsHtml = `<button class="btn" disabled>${t("workingBtn")}</button>`;
        } else if (!installed) {
          buttonsHtml = `<button class="btn btn-primary" data-act="download" ${anyBusy ? "disabled" : ""}>${t("downloadBtn")}</button>`;
        } else {
          buttonsHtml = `
            <button class="btn btn-danger" data-act="delete" ${anyBusy ? "disabled" : ""}>${t("deleteBtn")}</button>
            <button class="btn btn-primary" data-act="apply" ${anyBusy ? "disabled" : ""}>${isActive ? t("reapplyBtn") : t("applyBtn")}</button>
          `;
        }
        footerHtml = `
          <div class="pack-foot">
            <span class="pack-size">${installed ? t("savedPrefix") + " • " + formatBytes(installed.size) : pack.size}</span>
            <div class="btn-row">${buttonsHtml}</div>
          </div>
        `;
      }

      card.innerHTML = `
        <div class="pack-top">
          <div>
            <div class="pack-name">${pack.name}</div>
            <div class="pack-desc">${pack.description}</div>
          </div>
          <span class="tag ${isActive ? "good" : ""}">${isActive ? t("activeTag") : pack.tag}</span>
        </div>
        ${previewHtml}
        ${footerHtml}
      `;

      const dlBtn = card.querySelector('[data-act="download"]');
      if (dlBtn) dlBtn.addEventListener("click", () => handleDownload(pack));
      const cancelBtn = card.querySelector('[data-act="cancel"]');
      if (cancelBtn) cancelBtn.addEventListener("click", () => handleCancelDownload());
      const applyBtn = card.querySelector('[data-act="apply"]');
      if (applyBtn) applyBtn.addEventListener("click", () => handleApply(pack));
      const delBtn = card.querySelector('[data-act="delete"]');
      if (delBtn) delBtn.addEventListener("click", () => handleDelete(pack));

      list.appendChild(card);
    });

    if (state.dl.active) updateDownloadDOM();
  }

  async function handleDownload(pack) {
    if (!state.isRootWebUI) {
      showToast(t("previewBanner"));
      return;
    }
    state.dl = {
      active: true,
      packId: pack.id,
      packName: pack.name,
      percent: 0,
      downloaded: 0,
      total: 0
    };
    renderPacks();

    const res = await runTool(["download_start", pack.id, pack.url]);
    if (res.errno === 0 && res.stdout.startsWith("OK:")) {
      startDownloadPoll();
    } else {
      state.dl.active = false;
      state.dl.packId = null;
      showToast(res.stdout.replace(/^ERR:/, "").trim() || "Download failed");
      renderPacks();
    }
  }

  async function handleCancelDownload() {
    stopDownloadPoll();
    state.dl.active = false;
    state.dl.packId = null;
    if (state.isRootWebUI) {
      await runTool(["download_cancel"]);
    }
    showToast(t("cancelledToast"));
    renderPacks();
  }

  async function handleApply(pack) {
    if (!state.isRootWebUI) {
      openApplyWarnModal(pack.name);
      return;
    }
    state.busyPackId = pack.id;
    renderPacks();
    let ok = false;
    let errText = "";
    try {
      const res = await runTool(["apply", pack.id, state.status.active_method, pack.name]);
      if (res.errno === 0 && res.stdout.startsWith("OK:")) {
        ok = true;
      } else {
        errText = (res.stdout || "Failed").replace(/^(OK|ERR):/, "").trim();
      }
    } finally {
      state.busyPackId = null;
      await refreshStatus();
    }
    if (ok) {
      openApplyWarnModal(pack.name);
    } else if (errText) {
      showToast(errText);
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
    renderHomeWarning();
    renderMethods();
    renderPacks();
  }

  document.querySelectorAll(".seg-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".seg-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.activeTab = btn.dataset.tab;
      if (state.activeTab === "local") {
        scanLocalDownloads();
      } else {
        renderPacks();
      }
    });
  });

  document.getElementById("goPacksBtn").addEventListener("click", () => switchPage("packs"));
  document.getElementById("goMethodsBtn").addEventListener("click", () => switchPage("methods"));

  document.querySelectorAll("#langChoices .chip").forEach(btn => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.lang;
      localStorage.setItem("eh_lang", state.lang);
      renderAll();
    });
  });

  document.querySelectorAll("#dockChoices .chip").forEach(btn => {
    btn.addEventListener("click", () => {
      state.dockPref = btn.dataset.dock;
      localStorage.setItem("eh_dock", state.dockPref);
      renderAll();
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

  document.getElementById("dismissSafeBtn").addEventListener("click", async () => {
    if (!state.isRootWebUI) {
      state.status.safe_mode = false;
      renderHeader();
      return;
    }
    await runTool(["clear_safe_mode"]);
    await refreshStatus();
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
