(function () {
  "use strict";

  var CURRENCIES = {
    USD: { symbol: "$", rate: 1, decimals: 2, label: "USD ($)" },
    EUR: { symbol: "€", rate: 0.92, decimals: 2, label: "EUR (€)" },
    GBP: { symbol: "£", rate: 0.79, decimals: 2, label: "GBP (£)" },
    INR: { symbol: "₹", rate: 84.5, decimals: 0, label: "INR (₹)" },
    JPY: { symbol: "¥", rate: 153.0, decimals: 0, label: "JPY (¥)" },
    AED: { symbol: "د.إ ", rate: 3.67, decimals: 2, label: "AED (د.إ)" },
    CAD: { symbol: "C$", rate: 1.39, decimals: 2, label: "CAD (C$)" },
    AUD: { symbol: "A$", rate: 1.52, decimals: 2, label: "AUD (A$)" }
  };

  var TRANSLATIONS = {
    EN: {
      nav_home: "Home",
      nav_about: "About",
      nav_tours: "Tours",
      nav_blog: "Blog",
      nav_contact: "Contact",
      nav_signin: "Sign In",
      hero_badge: "✨ 2026 3D Interactive Travel Experience",
      hero_title: "Where Do You Want to Go?",
      hero_sub: "Spin the 3D globe, pick your dream destination, and unlock curated luxury tours, instant flight deals, and 24/7 concierge support.",
      search_placeholder: "Where do you want to go? (e.g. Venice, Paris, Tokyo...)",
      search_btn: "Explore Now",
      lbl_checkin: "Check In",
      lbl_checkout: "Check Out",
      lbl_guests: "Travelers",
      sec_popular_title: "Popular Destinations",
      sec_popular_sub: "Navigate the Globe with Confidence",
      sec_rec_eyebrow: "Curated Experiences",
      sec_rec_title: "Recommended For You",
      sec_rec_sub: "The best booking platform you can trust",
      sec_deals_title: "Flight Offers Deals",
      sec_deals_sub: "Competitive fares for your route-specific searches.",
      sec_dest_eyebrow: "Explore By City",
      sec_dest_title: "Popular Destinations",
      sec_dest_sub: "Favorite destinations based on customer reviews",
      sec_video_eyebrow: "2026 Cinema Reels",
      sec_video_title: "Journey to the Most Beautiful Places on Earth",
      sec_faq_title: "Frequently Asked Questions",
      sec_blog_title: "News, Tips & Guides"
    },
    HI: {
      nav_home: "होम",
      nav_about: "हमारे बारे में",
      nav_tours: "टूर्स",
      nav_blog: "ब्लॉग",
      nav_contact: "संपर्क",
      nav_signin: "साइन इन",
      hero_badge: "✨ 2026 3D इंटरैक्टिव ट्रैवल अनुभव",
      hero_title: "आप कहाँ जाना चाहते हैं?",
      hero_sub: "3D ग्लोब घुमाएं, अपना पसंदीदा गंतव्य चुनें, और लक्ज़री टूर, फ्लाइट डील्स व 24/7 सहायता पाएं।",
      search_placeholder: "आप कहाँ जाना चाहते हैं? (जैसे वेनिस, पेरिस, न्यूयॉर्क...)",
      search_btn: "खोजें",
      lbl_checkin: "चेक इन",
      lbl_checkout: "चेक आउट",
      lbl_guests: "यात्री",
      sec_popular_title: "लोकप्रिय गंतव्य",
      sec_popular_sub: "विश्वास के साथ दुनिया घूमें",
      sec_rec_eyebrow: "विशेष अनुभव",
      sec_rec_title: "आपके लिए अनुशंसित",
      sec_rec_sub: "सबसे भरोसेमंद ट्रैवल बुकिंग प्लेटफॉर्म",
      sec_deals_title: "फ्लाइट ऑफर डील्स",
      sec_deals_sub: "आपके रूट के लिए बेहतरीन किराए।",
      sec_dest_eyebrow: "शहर के अनुसार देखें",
      sec_dest_title: "प्रमुख गंतव्य",
      sec_dest_sub: "ग्राहक समीक्षाओं पर आधारित पसंदीदा स्थान",
      sec_video_eyebrow: "2026 सिनेमा रील्स",
      sec_video_title: "पृथ्वी की सबसे खूबसूरत जगहों की यात्रा",
      sec_faq_title: "अक्सर पूछे जाने वाले प्रश्न",
      sec_blog_title: "समाचार, टिप्स और गाइड"
    },
    ES: {
      nav_home: "Inicio",
      nav_about: "Nosotros",
      nav_tours: "Tours",
      nav_blog: "Blog",
      nav_contact: "Contacto",
      nav_signin: "Iniciar sesión",
      hero_badge: "✨ Experiencia de Viaje 3D 2026",
      hero_title: "¿A Dónde Quieres Ir?",
      hero_sub: "Gira el globo 3D, elige tu destino soñado y descubre tours exclusivos, ofertas de vuelos y asistencia 24/7.",
      search_placeholder: "¿A dónde quieres ir? (ej. Venecia, París, Londres...)",
      search_btn: "Explorar Ahora",
      lbl_checkin: "Entrada",
      lbl_checkout: "Salida",
      lbl_guests: "Viajeros",
      sec_popular_title: "Destinos Populares",
      sec_popular_sub: "Navega el mundo con confianza",
      sec_rec_eyebrow: "Experiencias Curadas",
      sec_rec_title: "Recomendado Para Ti",
      sec_rec_sub: "La mejor plataforma de reservas en la que puedes confiar",
      sec_deals_title: "Ofertas de Vuelos",
      sec_deals_sub: "Tarifas competitivas para tus rutas favoritas.",
      sec_dest_eyebrow: "Explorar Por Ciudad",
      sec_dest_title: "Destinos Favoritos",
      sec_dest_sub: "Los destinos mejor valorados por viajeros",
      sec_video_eyebrow: "Galería 2026",
      sec_video_title: "Viaja a los Lugares Más Hermosos del Mundo",
      sec_faq_title: "Preguntas Frecuentes",
      sec_blog_title: "Noticias, Consejos y Guías"
    },
    FR: {
      nav_home: "Accueil",
      nav_about: "À propos",
      nav_tours: "Circuits",
      nav_blog: "Blog",
      nav_contact: "Contact",
      nav_signin: "Connexion",
      hero_badge: "✨ Expérience Voyage 3D 2026",
      hero_title: "Où Souhaitez-Vous Aller ?",
      hero_sub: "Faites tourner le globe 3D, choisissez votre destination de rêve et profitez de circuits privés et vols exclusifs.",
      search_placeholder: "Où voulez-vous aller ? (ex. Venise, Paris, Londres...)",
      search_btn: "Explorer",
      lbl_checkin: "Arrivée",
      lbl_checkout: "Départ",
      lbl_guests: "Voyageurs",
      sec_popular_title: "Destinations Populaires",
      sec_popular_sub: "Explorez le monde en toute confiance",
      sec_rec_eyebrow: "Sélection Privée",
      sec_rec_title: "Recommandé Pour Vous",
      sec_rec_sub: "La plateforme de réservation de confiance",
      sec_deals_title: "Offres de Vols",
      sec_deals_sub: "Tarifs compétitifs sur vos itinéraires favoris.",
      sec_dest_eyebrow: "Explorer Par Ville",
      sec_dest_title: "Destinations Phares",
      sec_dest_sub: "Les destinations préférées de nos voyageurs",
      sec_video_eyebrow: "Vidéos 2026",
      sec_video_title: "Voyagez vers les Plus Beaux Endroits du Monde",
      sec_faq_title: "Questions Fréquentes",
      sec_blog_title: "Actualités, Conseils & Guides"
    },
    DE: {
      nav_home: "Startseite",
      nav_about: "Über uns",
      nav_tours: "Touren",
      nav_blog: "Blog",
      nav_contact: "Kontakt",
      nav_signin: "Anmelden",
      hero_badge: "✨ 2026 3D-Reiseerlebnis",
      hero_title: "Wohin Möchten Sie Reisen?",
      hero_sub: "Drehen Sie den 3D-Globus, wählen Sie Ihr Traumziel und entdecken Sie kuratierte Touren und Flugangebote.",
      search_placeholder: "Wohin möchten Sie reisen? (z.B. Venedig, Paris...)",
      search_btn: "Jetzt Entdecken",
      lbl_checkin: "Anreise",
      lbl_checkout: "Abreise",
      lbl_guests: "Reisende",
      sec_popular_title: "Beliebte Reiseziele",
      sec_popular_sub: "Sicher um die Welt reisen",
      sec_rec_eyebrow: "Kuratierte Erlebnisse",
      sec_rec_title: "Für Sie Empfohlen",
      sec_rec_sub: "Die Buchungsplattform Ihres Vertrauens",
      sec_deals_title: "Flugangebote",
      sec_deals_sub: "Top-Tarife für Ihre Wunschrouten.",
      sec_dest_eyebrow: "Nach Stadt Entdecken",
      sec_dest_title: "Top-Destinationen",
      sec_dest_sub: "Lieblingsziele basierend auf Gästebewertungen",
      sec_video_eyebrow: "2026 Videogalerie",
      sec_video_title: "Reise zu den Schönsten Orten der Erde",
      sec_faq_title: "Häufig Gestellte Fragen",
      sec_blog_title: "News, Tipps & Guides"
    },
    JA: {
      nav_home: "ホーム",
      nav_about: "私たちについて",
      nav_tours: "ツアー",
      nav_blog: "ブログ",
      nav_contact: "お問い合わせ",
      nav_signin: "ログイン",
      hero_badge: "✨ 2026 3Dインタラクティブ旅行体験",
      hero_title: "どこへ行きたいですか？",
      hero_sub: "3D地球儀を回して理想の目的地を選び、厳選ツアーやお得な航空券、24時間サポートを体験しましょう。",
      search_placeholder: "行き先を入力（例：ヴェネツィア、パリ、ロンドン...）",
      search_btn: "今すぐ探索",
      lbl_checkin: "チェックイン",
      lbl_checkout: "チェックアウト",
      lbl_guests: "旅行者",
      sec_popular_title: "人気の目的地",
      sec_popular_sub: "安心のグローバル旅行ナビ",
      sec_rec_eyebrow: "厳選体験",
      sec_rec_title: "あなたへのおすすめ",
      sec_rec_sub: "信頼できるラグジュアリー予約プラットフォーム",
      sec_deals_title: "航空券スペシャルオファー",
      sec_deals_sub: "ルート別のお得な運賃をご案内。",
      sec_dest_eyebrow: "都市から探す",
      sec_dest_title: "人気の都市",
      sec_dest_sub: "旅行者の評価に基づくトップスポット",
      sec_video_eyebrow: "2026 シネマリール",
      sec_video_title: "世界で最も美しい場所への旅",
      sec_faq_title: "よくある質問",
      sec_blog_title: "ニュース・旅のヒント"
    },
    AR: {
      nav_home: "الرئيسية",
      nav_about: "من نحن",
      nav_tours: "الجولات",
      nav_blog: "المدونة",
      nav_contact: "اتصل بنا",
      nav_signin: "تسجيل الدخول",
      hero_badge: "✨ تجربة سفر ثلاثية الأبعاد 2026",
      hero_title: "إلى أين تريد أن تسافر؟",
      hero_sub: "أدر الكرة الأرضية ثلاثية الأبعاد، اختر وجهتك المفضلة، واستمتع بأفضل الجولات وعروض الطيران على مدار الساعة.",
      search_placeholder: "إلى أين تريد الذهاب؟ (مثل البندقية، باريس، لندن...)",
      search_btn: "استكشف الآن",
      lbl_checkin: "تاريخ الوصول",
      lbl_checkout: "تاريخ المغادرة",
      lbl_guests: "المسافرون",
      sec_popular_title: "الوجهات الشائعة",
      sec_popular_sub: "سافر حول العالم بثقة",
      sec_rec_eyebrow: "تجارب مختارة",
      sec_rec_title: "موصى به لك",
      sec_rec_sub: "منصة الحجز الموثوقة لرحلاتك",
      sec_deals_title: "عروض تذاكر الطيران",
      sec_deals_sub: "أسعار تنافسية لرحلاتك المفضلة.",
      sec_dest_eyebrow: "استكشف حسب المدينة",
      sec_dest_title: "أفضل الوجهات",
      sec_dest_sub: "الوجهات المفضلة بناءً على تقييمات المسافرين",
      sec_video_eyebrow: "معرض الفيديو 2026",
      sec_video_title: "رحلة إلى أجمل الأماكن على وجه الأرض",
      sec_faq_title: "الأسئلة الشائعة",
      sec_blog_title: "أخبار ونصائح السفر"
    },
    PT: {
      nav_home: "Início",
      nav_about: "Sobre",
      nav_tours: "Passeios",
      nav_blog: "Blog",
      nav_contact: "Contato",
      nav_signin: "Entrar",
      hero_badge: "✨ Experiência de Viagem 3D 2026",
      hero_title: "Para Onde Você Quer Ir?",
      hero_sub: "Gire o globo 3D, escolha seu destino dos sonhos e descubra passeios exclusivos e ofertas de voos.",
      search_placeholder: "Para onde você quer ir? (ex. Veneza, Paris, Lisboa...)",
      search_btn: "Explorar Agora",
      lbl_checkin: "Check-in",
      lbl_checkout: "Check-out",
      lbl_guests: "Viajantes",
      sec_popular_title: "Destinos Populares",
      sec_popular_sub: "Navegue pelo mundo com confiança",
      sec_rec_eyebrow: "Experiências Selecionadas",
      sec_rec_title: "Recomendado Para Você",
      sec_rec_sub: "A melhor plataforma de reservas para sua viagem",
      sec_deals_title: "Ofertas de Voos",
      sec_deals_sub: "Tarifas competitivas para suas rotas.",
      sec_dest_eyebrow: "Explorar Por Cidade",
      sec_dest_title: "Destinos Favoritos",
      sec_dest_sub: "Destinos mais bem avaliados pelos clientes",
      sec_video_eyebrow: "Galeria 2026",
      sec_video_title: "Jornada pelos Lugares Mais Lindos da Terra",
      sec_faq_title: "Perguntas Frequentes",
      sec_blog_title: "Notícias, Dicas e Guias"
    }
  };

  function getSavedCurrency() {
    var c = localStorage.getItem("travila_currency") || "USD";
    return CURRENCIES[c] ? c : "USD";
  }

  function getSavedLang() {
    var l = localStorage.getItem("travila_lang") || "EN";
    return TRANSLATIONS[l] ? l : "EN";
  }

  window.formatTravilaPrice = function (usdAmount) {
    var code = getSavedCurrency();
    var cfg = CURRENCIES[code];
    var converted = parseFloat(usdAmount) * cfg.rate;
    var formatted = cfg.decimals === 0
      ? Math.round(converted).toLocaleString()
      : converted.toLocaleString(undefined, { minimumFractionDigits: cfg.decimals, maximumFractionDigits: cfg.decimals });
    return cfg.symbol + formatted;
  };

  window.applyCurrency = function (code, silent) {
    if (!CURRENCIES[code]) return;
    localStorage.setItem("travila_currency", code);
    document.querySelectorAll(".currency-label").forEach(function (el) {
      el.textContent = code;
    });
    document.querySelectorAll("[data-price-usd]").forEach(function (el) {
      var usd = parseFloat(el.getAttribute("data-price-usd"));
      if (!isNaN(usd)) {
        var suffix = el.getAttribute("data-price-suffix") || "";
        el.innerHTML = window.formatTravilaPrice(usd) + (suffix ? ' <small class="fw-normal text-secondary fs-6">' + suffix + "</small>" : "");
      }
    });
    window.dispatchEvent(new CustomEvent("travila:currencyChanged", { detail: { code: code } }));
    if (!silent && window.showTravilaToast) {
      window.showTravilaToast("All prices converted to " + CURRENCIES[code].label);
    }
  };

  window.applyLanguage = function (lang, silent) {
    if (!TRANSLATIONS[lang]) return;
    localStorage.setItem("travila_lang", lang);
    var dict = TRANSLATIONS[lang];
    document.documentElement.dir = lang === "AR" ? "rtl" : "ltr";
    document.querySelectorAll(".lang-label").forEach(function (el) {
      el.textContent = lang;
    });
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) el.setAttribute("placeholder", dict[key]);
    });
    if (!silent && window.showTravilaToast) {
      window.showTravilaToast("Language changed to " + lang);
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".currency-option").forEach(function (item) {
      item.addEventListener("click", function (e) {
        e.preventDefault();
        window.applyCurrency(item.dataset.currency, false);
      });
    });

    document.querySelectorAll(".lang-option").forEach(function (item) {
      item.addEventListener("click", function (e) {
        e.preventDefault();
        window.applyLanguage(item.dataset.lang, false);
      });
    });

    window.applyCurrency(getSavedCurrency(), true);
    window.applyLanguage(getSavedLang(), true);
  });
})();
