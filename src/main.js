/* ══════════════════════════════════════════════
   CONFIGURATION — Replace with your values
══════════════════════════════════════════════ */
import "./style.css";
const SUPABASE_URL = "YOUR_SUPABASE_URL";
const SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_KEY";

/* Init Supabase only if config is provided */
let sb = null;
try {
  if (!SUPABASE_URL.includes("YOUR_") && !SUPABASE_ANON_KEY.includes("YOUR_")) {
    sb = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }
} catch (e) {
  console.warn("Supabase not configured:", e);
}

/* ══════════════════════════════════════════════
   TRANSLATIONS — 10 languages
══════════════════════════════════════════════ */
const T = {
  es: {
    "meta.title": "Galaxy Craft – Create · Light · Collect",
    "topbar.shipping": "Envíos a todo el mundo",
    "topbar.passion": "Hecho con pasión para verdaderos fans",
    "topbar.handmade": "Piezas únicas hechas a mano",
    "nav.home": "Inicio",
    "nav.store": "Tienda",
    "nav.collections": "Colecciones",
    "nav.about": "Sobre Nosotros",
    "nav.contact": "Contacto",
    "hero.line1": "Da vida a tus",
    "hero.line2": "Fandoms",
    "hero.line3": "Favoritos",
    "hero.subtitle":
      "Cuadros iluminados, figuras 3D y merch exclusivo de tus sagas, animes y películas favoritas.",
    "hero.cta": "Explorar Tienda",
    "hero.f1title": "Diseño Exclusivo",
    "hero.f1sub": "Piezas únicas",
    "hero.f2title": "Hecho a Mano",
    "hero.f2sub": "Con amor y detalle",
    "hero.f3title": "Iluminación LED",
    "hero.f3sub": "Tecnología y arte",
    "cat.label": "Nuestras Categorías",
    "cat.title": "Colecciona tu Pasión",
    "cat.loved": "Seres Queridos",
    "cat.anime": "Anime",
    "cat.cinema": "Cine & Series",
    "cat.gaming": "Gaming",
    "cat.merch": "Merch",
    "cat.explore": "Explorar",
    "prod.label": "Productos Destacados",
    "prod.title": "Lo Más Nuevo",
    "prod.p1": "Cuadro LED 3D – Goku",
    "prod.p2": "Millennium Falcon 3D + LED",
    "prod.p3": "Darth Vader LED Bust",
    "prod.p4": "Stormtrooper 3D Helmet",
    "prod.p5": "TIE Fighter 3D + LED",
    "prod.viewAll": "Ver Todos los Productos",
    "feat.f1h": "Piezas Exclusivas",
    "feat.f1p": "Diseños únicos que no encontrarás en otro lugar.",
    "feat.f2h": "Impresión 3D de Alta Calidad",
    "feat.f2p": "Detalles precisos y materiales premium.",
    "feat.f3h": "Iluminación LED",
    "feat.f3p": "Dale vida a tus piezas con tecnología LED.",
    "feat.f4h": "Envíos a Todo el Mundo",
    "feat.f4p": "Llevamos tu pasión a donde estés.",
    "feat.f5h": "Empaque Premium",
    "feat.f5p": "Protegemos tu compra como una pieza de colección.",
    "about.label": "Sobre Nosotros",
    "about.title": "Hecho por Fans,\nPara Fans",
    "about.text":
      "En Galaxy Craft creamos piezas únicas que combinan arte, tecnología y pasión. Cada producto está hecho a mano con atención al detalle para que puedas coleccionar momentos inolvidables.",
    "about.cta": "Conoce Nuestra Historia",
    "footer.brand":
      "Creamos piezas únicas para coleccionistas apasionados del universo geek, anime, gaming y ciencia ficción.",
    "footer.store": "Tienda",
    "footer.allProducts": "Todos los productos",
    "footer.new": "Novedades",
    "footer.offers": "Ofertas",
    "footer.bestsellers": "Más vendidos",
    "footer.collections": "Colecciones",
    "footer.help": "Ayuda",
    "footer.faq": "Preguntas frecuentes",
    "footer.shipping": "Envíos y devoluciones",
    "footer.terms": "Términos y condiciones",
    "footer.privacy": "Política de privacidad",
    "footer.nl.title": "Suscríbete y obtén 10% OFF",
    "footer.nl.sub": "Recibe ofertas exclusivas y novedades.",
    "footer.nl.placeholder": "Tu correo electrónico",
    "footer.copy": "© 2024 Galaxy Craft. Todos los derechos reservados.",
    "footer.made": "Diseñado con ❤ para verdaderos fans",
    "auth.login": "Entrar",
    "auth.profile": "Mi Perfil",
    "auth.orders": "Mis Pedidos",
    "auth.wishlist": "Favoritos",
    "auth.logout": "Cerrar Sesión",
    "auth.modal.title": "GALAXY CRAFT",
    "auth.modal.subtitle":
      "Accede o crea tu cuenta para guardar favoritos, gestionar pedidos y más.",
    "auth.google": "Continuar con Google",
    "auth.github": "Continuar con GitHub",
    "auth.discord": "Continuar con Discord",
    "auth.terms":
      "Al continuar, aceptas nuestros Términos de Servicio y Política de Privacidad.",
    "lang.label": "Idioma",
    "toast.sub.ok": "¡Suscrito!",
    "toast.sub.ok.msg": "Gracias, revisa tu correo.",
    "toast.sub.dup": "Ya estás suscrito",
    "toast.sub.dup.msg": "Este correo ya está en nuestra lista.",
    "toast.sub.err": "Error",
    "toast.sub.err.msg": "Inténtalo de nuevo.",
    "toast.auth.ok": "¡Bienvenido!",
    "toast.auth.ok.msg": "Sesión iniciada correctamente.",
    "toast.auth.err": "Error de autenticación",
    "toast.auth.err.msg": "Por favor, inténtalo de nuevo.",
    "toast.signout": "Sesión cerrada",
    "toast.signout.msg": "Hasta pronto.",
    "demo.mode": "Modo demo",
    "demo.msg": "Configura Supabase para activar esta función.",
  },
  en: {
    "meta.title": "Galaxy Craft – Create · Light · Collect",
    "topbar.shipping": "Worldwide shipping",
    "topbar.passion": "Made with passion for true fans",
    "topbar.handmade": "Unique handmade pieces",
    "nav.home": "Home",
    "nav.store": "Shop",
    "nav.collections": "Collections",
    "nav.about": "About Us",
    "nav.contact": "Contact",
    "hero.line1": "Bring your",
    "hero.line2": "Fandoms",
    "hero.line3": "To Life",
    "hero.subtitle":
      "LED wall art, 3D figures and exclusive merch inspired by your favorite sagas, anime and films.",
    "hero.cta": "Explore Store",
    "hero.f1title": "Exclusive Design",
    "hero.f1sub": "Unique pieces",
    "hero.f2title": "Handmade",
    "hero.f2sub": "With love & detail",
    "hero.f3title": "LED Lighting",
    "hero.f3sub": "Technology & art",
    "cat.label": "Our Categories",
    "cat.title": "Collect Your Passion",
    "cat.loved": "Loved Ones",
    "cat.anime": "Anime",
    "cat.cinema": "Movies & Series",
    "cat.gaming": "Gaming",
    "cat.merch": "Merch",
    "cat.explore": "Explore",
    "prod.label": "Featured Products",
    "prod.title": "What's New",
    "prod.p1": "LED 3D Frame – Goku",
    "prod.p2": "Millennium Falcon 3D + LED",
    "prod.p3": "Darth Vader LED Bust",
    "prod.p4": "Stormtrooper 3D Helmet",
    "prod.p5": "TIE Fighter 3D + LED",
    "prod.viewAll": "View All Products",
    "feat.f1h": "Exclusive Pieces",
    "feat.f1p": "Unique designs you won't find anywhere else.",
    "feat.f2h": "High Quality 3D Printing",
    "feat.f2p": "Precise details and premium materials.",
    "feat.f3h": "LED Lighting",
    "feat.f3p": "Bring your pieces to life with LED technology.",
    "feat.f4h": "Worldwide Shipping",
    "feat.f4p": "We bring your passion wherever you are.",
    "feat.f5h": "Premium Packaging",
    "feat.f5p": "We protect your purchase like a collectible.",
    "about.label": "About Us",
    "about.title": "Made by Fans,\nFor Fans",
    "about.text":
      "At Galaxy Craft we create unique pieces combining art, technology and passion. Every product is handmade with attention to detail so you can collect unforgettable moments.",
    "about.cta": "Learn Our Story",
    "footer.brand":
      "We create unique pieces for passionate collectors of geek, anime, gaming and sci-fi.",
    "footer.store": "Shop",
    "footer.allProducts": "All products",
    "footer.new": "New arrivals",
    "footer.offers": "Sales",
    "footer.bestsellers": "Best sellers",
    "footer.collections": "Collections",
    "footer.help": "Help",
    "footer.faq": "FAQ",
    "footer.shipping": "Shipping & returns",
    "footer.terms": "Terms & conditions",
    "footer.privacy": "Privacy policy",
    "footer.nl.title": "Subscribe & get 10% OFF",
    "footer.nl.sub": "Receive exclusive offers and news.",
    "footer.nl.placeholder": "Your email address",
    "footer.copy": "© 2024 Galaxy Craft. All rights reserved.",
    "footer.made": "Designed with ❤ for true fans",
    "auth.login": "Sign In",
    "auth.profile": "My Profile",
    "auth.orders": "My Orders",
    "auth.wishlist": "Wishlist",
    "auth.logout": "Sign Out",
    "auth.modal.title": "GALAXY CRAFT",
    "auth.modal.subtitle":
      "Sign in or create your account to save favorites, manage orders and more.",
    "auth.google": "Continue with Google",
    "auth.github": "Continue with GitHub",
    "auth.discord": "Continue with Discord",
    "auth.terms":
      "By continuing, you agree to our Terms of Service and Privacy Policy.",
    "lang.label": "Language",
    "toast.sub.ok": "Subscribed!",
    "toast.sub.ok.msg": "Thanks! Check your inbox.",
    "toast.sub.dup": "Already subscribed",
    "toast.sub.dup.msg": "This email is already on our list.",
    "toast.sub.err": "Error",
    "toast.sub.err.msg": "Please try again.",
    "toast.auth.ok": "Welcome!",
    "toast.auth.ok.msg": "Signed in successfully.",
    "toast.auth.err": "Auth error",
    "toast.auth.err.msg": "Please try again.",
    "toast.signout": "Signed out",
    "toast.signout.msg": "See you soon.",
    "demo.mode": "Demo mode",
    "demo.msg": "Configure Supabase to enable this feature.",
  },
  fr: {
    "nav.home": "Accueil",
    "nav.store": "Boutique",
    "nav.collections": "Collections",
    "nav.about": "À Propos",
    "nav.contact": "Contact",
    "hero.line1": "Donnez vie à vos",
    "hero.line2": "Fandoms",
    "hero.line3": "Favoris",
    "hero.subtitle":
      "Tableaux LED, figurines 3D et merch exclusif inspirés de vos sagas, animes et films favoris.",
    "hero.cta": "Explorer la Boutique",
    "cat.label": "Nos Catégories",
    "cat.title": "Collectionnez votre Passion",
    "cat.loved": "Êtres Chers",
    "cat.anime": "Anime",
    "cat.cinema": "Cinéma & Séries",
    "cat.gaming": "Gaming",
    "cat.merch": "Merch",
    "cat.explore": "Explorer",
    "prod.label": "Produits Vedettes",
    "prod.title": "Les Nouveautés",
    "prod.viewAll": "Voir Tous les Produits",
    "hero.f1title": "Design Exclusif",
    "hero.f1sub": "Pièces uniques",
    "hero.f2title": "Fait Main",
    "hero.f2sub": "Avec amour et détail",
    "hero.f3title": "Éclairage LED",
    "hero.f3sub": "Technologie et art",
    "about.label": "À Propos",
    "about.title": "Fait par des Fans,\nPour des Fans",
    "about.text":
      "Chez Galaxy Craft, nous créons des pièces uniques alliant art, technologie et passion. Chaque produit est fait main avec soin.",
    "about.cta": "Notre Histoire",
    "auth.login": "Connexion",
    "auth.logout": "Déconnexion",
    "auth.modal.title": "GALAXY CRAFT",
    "auth.modal.subtitle": "Connectez-vous ou créez votre compte.",
    "auth.google": "Continuer avec Google",
    "auth.github": "Continuer avec GitHub",
    "auth.discord": "Continuer avec Discord",
    "auth.terms":
      "En continuant, vous acceptez nos Conditions d'utilisation et notre Politique de confidentialité.",
    "footer.nl.title": "Abonnez-vous et obtenez 10% OFF",
    "footer.nl.placeholder": "Votre adresse e-mail",
    "footer.copy": "© 2024 Galaxy Craft. Tous droits réservés.",
    "lang.label": "Langue",
    "toast.sub.ok": "Abonné !",
    "toast.sub.ok.msg": "Merci ! Vérifiez votre boîte mail.",
    "demo.mode": "Mode démo",
    "demo.msg": "Configurez Supabase pour activer cette fonction.",
  },
  de: {
    "nav.home": "Startseite",
    "nav.store": "Shop",
    "nav.collections": "Kollektionen",
    "nav.about": "Über Uns",
    "nav.contact": "Kontakt",
    "hero.line1": "Erwecke deine",
    "hero.line2": "Fandoms",
    "hero.line3": "zum Leben",
    "hero.subtitle":
      "LED-Bilder, 3D-Figuren und exklusives Merch inspiriert von deinen Lieblingsreihen.",
    "hero.cta": "Shop erkunden",
    "cat.label": "Unsere Kategorien",
    "cat.title": "Sammel deine Leidenschaft",
    "cat.loved": "Geliebte Menschen",
    "cat.anime": "Anime",
    "cat.cinema": "Film & Serien",
    "cat.gaming": "Gaming",
    "cat.merch": "Merch",
    "cat.explore": "Erkunden",
    "prod.label": "Empfohlene Produkte",
    "prod.title": "Neuheiten",
    "prod.viewAll": "Alle Produkte ansehen",
    "hero.f1title": "Exklusives Design",
    "hero.f1sub": "Einzigartige Stücke",
    "hero.f2title": "Handgefertigt",
    "hero.f2sub": "Mit Liebe und Detail",
    "hero.f3title": "LED-Beleuchtung",
    "hero.f3sub": "Technologie und Kunst",
    "about.label": "Über Uns",
    "about.title": "Von Fans,\nFür Fans",
    "about.text":
      "Bei Galaxy Craft erschaffen wir einzigartige Stücke, die Kunst, Technologie und Leidenschaft verbinden.",
    "about.cta": "Unsere Geschichte",
    "auth.login": "Anmelden",
    "auth.logout": "Abmelden",
    "auth.modal.title": "GALAXY CRAFT",
    "auth.modal.subtitle": "Melde dich an oder erstelle ein Konto.",
    "auth.google": "Mit Google fortfahren",
    "auth.github": "Mit GitHub fortfahren",
    "auth.discord": "Mit Discord fortfahren",
    "auth.terms": "Durch Fortfahren stimmst du unseren Nutzungsbedingungen zu.",
    "footer.nl.title": "Abonniere und erhalte 10% Rabatt",
    "footer.nl.placeholder": "Deine E-Mail-Adresse",
    "footer.copy": "© 2024 Galaxy Craft. Alle Rechte vorbehalten.",
    "lang.label": "Sprache",
    "toast.sub.ok": "Abonniert!",
    "toast.sub.ok.msg": "Danke! Schau in deine E-Mails.",
    "demo.mode": "Demo-Modus",
    "demo.msg": "Konfiguriere Supabase um diese Funktion zu aktivieren.",
  },
  it: {
    "nav.home": "Home",
    "nav.store": "Negozio",
    "nav.collections": "Collezioni",
    "nav.about": "Chi Siamo",
    "nav.contact": "Contatti",
    "hero.line1": "Dai vita ai tuoi",
    "hero.line2": "Fandom",
    "hero.line3": "Preferiti",
    "hero.subtitle":
      "Quadri LED, figure 3D e merch esclusivo ispirato alle tue saghe preferite.",
    "hero.cta": "Esplora il Negozio",
    "cat.label": "Le Nostre Categorie",
    "cat.title": "Colleziona la tua Passione",
    "cat.loved": "Persone Care",
    "cat.anime": "Anime",
    "cat.cinema": "Cinema & Serie",
    "cat.gaming": "Gaming",
    "cat.merch": "Merch",
    "cat.explore": "Esplora",
    "prod.label": "Prodotti in Evidenza",
    "prod.title": "Le Novità",
    "prod.viewAll": "Vedi Tutti i Prodotti",
    "hero.f1title": "Design Esclusivo",
    "hero.f1sub": "Pezzi unici",
    "hero.f2title": "Fatto a Mano",
    "hero.f2sub": "Con amore e cura",
    "hero.f3title": "Illuminazione LED",
    "hero.f3sub": "Tecnologia e arte",
    "about.label": "Chi Siamo",
    "about.title": "Fatto da Fan,\nPer Fan",
    "about.text":
      "In Galaxy Craft creiamo pezzi unici che combinano arte, tecnologia e passione.",
    "about.cta": "La Nostra Storia",
    "auth.login": "Accedi",
    "auth.logout": "Esci",
    "auth.modal.title": "GALAXY CRAFT",
    "auth.modal.subtitle": "Accedi o crea il tuo account.",
    "auth.google": "Continua con Google",
    "auth.github": "Continua con GitHub",
    "auth.discord": "Continua con Discord",
    "auth.terms":
      "Continuando, accetti i nostri Termini di Servizio e la Privacy Policy.",
    "footer.nl.title": "Iscriviti e ottieni il 10% di sconto",
    "footer.nl.placeholder": "La tua email",
    "footer.copy": "© 2024 Galaxy Craft. Tutti i diritti riservati.",
    "lang.label": "Lingua",
    "toast.sub.ok": "Iscritto!",
    "toast.sub.ok.msg": "Grazie! Controlla la tua email.",
    "demo.mode": "Modalità demo",
    "demo.msg": "Configura Supabase per attivare questa funzione.",
  },
  pt: {
    "nav.home": "Início",
    "nav.store": "Loja",
    "nav.collections": "Coleções",
    "nav.about": "Sobre Nós",
    "nav.contact": "Contacto",
    "hero.line1": "Dê vida aos seus",
    "hero.line2": "Fandoms",
    "hero.line3": "Favoritos",
    "hero.subtitle":
      "Quadros LED, figuras 3D e merch exclusivo inspirado nas suas sagas favoritas.",
    "hero.cta": "Explorar Loja",
    "cat.label": "Nossas Categorias",
    "cat.title": "Colecione sua Paixão",
    "cat.loved": "Entes Queridos",
    "cat.anime": "Anime",
    "cat.cinema": "Cinema & Séries",
    "cat.gaming": "Gaming",
    "cat.merch": "Merch",
    "cat.explore": "Explorar",
    "prod.label": "Produtos em Destaque",
    "prod.title": "As Novidades",
    "prod.viewAll": "Ver Todos os Produtos",
    "hero.f1title": "Design Exclusivo",
    "hero.f1sub": "Peças únicas",
    "hero.f2title": "Feito à Mão",
    "hero.f2sub": "Com amor e detalhe",
    "hero.f3title": "Iluminação LED",
    "hero.f3sub": "Tecnologia e arte",
    "about.label": "Sobre Nós",
    "about.title": "Feito por Fãs,\nPara Fãs",
    "about.text":
      "Na Galaxy Craft criamos peças únicas que combinam arte, tecnologia e paixão.",
    "about.cta": "Nossa História",
    "auth.login": "Entrar",
    "auth.logout": "Sair",
    "auth.modal.title": "GALAXY CRAFT",
    "auth.modal.subtitle": "Entre ou crie sua conta.",
    "auth.google": "Continuar com Google",
    "auth.github": "Continuar com GitHub",
    "auth.discord": "Continuar com Discord",
    "auth.terms":
      "Ao continuar, você concorda com nossos Termos de Serviço e Política de Privacidade.",
    "footer.nl.title": "Inscreva-se e ganhe 10% OFF",
    "footer.nl.placeholder": "Seu endereço de e-mail",
    "footer.copy": "© 2024 Galaxy Craft. Todos os direitos reservados.",
    "lang.label": "Idioma",
    "toast.sub.ok": "Inscrito!",
    "toast.sub.ok.msg": "Obrigado! Verifique seu e-mail.",
    "demo.mode": "Modo demo",
    "demo.msg": "Configure o Supabase para ativar esta função.",
  },
  ja: {
    "nav.home": "ホーム",
    "nav.store": "ショップ",
    "nav.collections": "コレクション",
    "nav.about": "私たちについて",
    "nav.contact": "お問い合わせ",
    "hero.line1": "あなたの",
    "hero.line2": "ファンダム",
    "hero.line3": "に命を吹き込む",
    "hero.subtitle":
      "LEDアート、3Dフィギュア、お気に入りのサーガ・アニメ・映画からインスパイアされた限定マーチ。",
    "hero.cta": "ショップを探索",
    "cat.label": "カテゴリー",
    "cat.title": "情熱をコレクション",
    "cat.loved": "大切な人",
    "cat.anime": "アニメ",
    "cat.cinema": "映画 & シリーズ",
    "cat.gaming": "ゲーミング",
    "cat.merch": "グッズ",
    "cat.explore": "探索",
    "prod.label": "注目商品",
    "prod.title": "新着商品",
    "prod.viewAll": "全商品を見る",
    "hero.f1title": "限定デザイン",
    "hero.f1sub": "ユニークな作品",
    "hero.f2title": "ハンドメイド",
    "hero.f2sub": "愛と細部へのこだわり",
    "hero.f3title": "LED照明",
    "hero.f3sub": "テクノロジーとアート",
    "about.label": "私たちについて",
    "about.title": "ファンによる、\nファンのための",
    "about.text":
      "Galaxy Craftでは、アート、テクノロジー、情熱を組み合わせたユニークな作品を制作しています。",
    "about.cta": "私たちの物語",
    "auth.login": "サインイン",
    "auth.logout": "サインアウト",
    "auth.modal.title": "GALAXY CRAFT",
    "auth.modal.subtitle": "アカウントにサインインまたは作成してください。",
    "auth.google": "Googleで続ける",
    "auth.github": "GitHubで続ける",
    "auth.discord": "Discordで続ける",
    "auth.terms":
      "続けることで、利用規約とプライバシーポリシーに同意したことになります。",
    "footer.nl.title": "購読して10%オフ",
    "footer.nl.placeholder": "メールアドレス",
    "footer.copy": "© 2024 Galaxy Craft. 全著作権所有。",
    "lang.label": "言語",
    "toast.sub.ok": "登録完了！",
    "toast.sub.ok.msg": "ありがとうございます！メールをご確認ください。",
    "demo.mode": "デモモード",
    "demo.msg": "この機能を有効にするにはSupabaseを設定してください。",
  },
  zh: {
    "nav.home": "首页",
    "nav.store": "商店",
    "nav.collections": "系列",
    "nav.about": "关于我们",
    "nav.contact": "联系",
    "hero.line1": "让你的",
    "hero.line2": "同人圈",
    "hero.line3": "栩栩如生",
    "hero.subtitle":
      "LED发光画、3D手办和独家周边，灵感来自你最喜爱的动漫、电影和游戏。",
    "hero.cta": "浏览商店",
    "cat.label": "我们的分类",
    "cat.title": "收集你的热情",
    "cat.loved": "挚爱之人",
    "cat.anime": "动漫",
    "cat.cinema": "电影 & 剧集",
    "cat.gaming": "游戏",
    "cat.merch": "周边",
    "cat.explore": "探索",
    "prod.label": "精选商品",
    "prod.title": "最新上架",
    "prod.viewAll": "查看所有商品",
    "hero.f1title": "独家设计",
    "hero.f1sub": "独一无二的作品",
    "hero.f2title": "手工制作",
    "hero.f2sub": "用爱与细节打造",
    "hero.f3title": "LED照明",
    "hero.f3sub": "科技与艺术",
    "about.label": "关于我们",
    "about.title": "由粉丝制作，\n为粉丝服务",
    "about.text": "在Galaxy Craft，我们创作融合艺术、科技和热情的独特作品。",
    "about.cta": "了解我们的故事",
    "auth.login": "登录",
    "auth.logout": "退出登录",
    "auth.modal.title": "GALAXY CRAFT",
    "auth.modal.subtitle": "登录或创建您的账号。",
    "auth.google": "使用Google继续",
    "auth.github": "使用GitHub继续",
    "auth.discord": "使用Discord继续",
    "auth.terms": "继续即表示您同意我们的服务条款和隐私政策。",
    "footer.nl.title": "订阅获得9折优惠",
    "footer.nl.placeholder": "您的电子邮件地址",
    "footer.copy": "© 2024 Galaxy Craft. 版权所有。",
    "lang.label": "语言",
    "toast.sub.ok": "已订阅！",
    "toast.sub.ok.msg": "感谢！请查看您的邮件。",
    "demo.mode": "演示模式",
    "demo.msg": "请配置Supabase以启用此功能。",
  },
  ko: {
    "nav.home": "홈",
    "nav.store": "쇼핑",
    "nav.collections": "컬렉션",
    "nav.about": "소개",
    "nav.contact": "문의",
    "hero.line1": "당신의",
    "hero.line2": "팬덤을",
    "hero.line3": "살아나게 하다",
    "hero.subtitle":
      "LED 아트, 3D 피규어, 좋아하는 시리즈·애니·영화에서 영감받은 독점 굿즈.",
    "hero.cta": "스토어 탐험",
    "cat.label": "카테고리",
    "cat.title": "열정을 수집하세요",
    "cat.loved": "소중한 사람",
    "cat.anime": "애니메이션",
    "cat.cinema": "영화 & 시리즈",
    "cat.gaming": "게이밍",
    "cat.merch": "굿즈",
    "cat.explore": "탐색",
    "prod.label": "추천 상품",
    "prod.title": "신상품",
    "prod.viewAll": "모든 상품 보기",
    "hero.f1title": "독점 디자인",
    "hero.f1sub": "유니크한 작품",
    "hero.f2title": "수제 제작",
    "hero.f2sub": "사랑과 디테일",
    "hero.f3title": "LED 조명",
    "hero.f3sub": "기술과 예술",
    "about.label": "소개",
    "about.title": "팬이 만들고,\n팬을 위한",
    "about.text":
      "Galaxy Craft에서는 예술, 기술, 열정을 결합한 독특한 작품을 만듭니다.",
    "about.cta": "우리 이야기",
    "auth.login": "로그인",
    "auth.logout": "로그아웃",
    "auth.modal.title": "GALAXY CRAFT",
    "auth.modal.subtitle": "계정에 로그인하거나 만드세요.",
    "auth.google": "Google로 계속",
    "auth.github": "GitHub로 계속",
    "auth.discord": "Discord로 계속",
    "auth.terms": "계속함으로써 이용약관 및 개인정보 처리방침에 동의합니다.",
    "footer.nl.title": "구독하고 10% 할인 받기",
    "footer.nl.placeholder": "이메일 주소",
    "footer.copy": "© 2024 Galaxy Craft. 모든 권리 보유.",
    "lang.label": "언어",
    "toast.sub.ok": "구독 완료!",
    "toast.sub.ok.msg": "감사합니다! 이메일을 확인하세요.",
    "demo.mode": "데모 모드",
    "demo.msg": "이 기능을 활성화하려면 Supabase를 구성하세요.",
  },
  ar: {
    "nav.home": "الرئيسية",
    "nav.store": "المتجر",
    "nav.collections": "المجموعات",
    "nav.about": "من نحن",
    "nav.contact": "اتصل بنا",
    "hero.line1": "أحيِ",
    "hero.line2": "فاندومك",
    "hero.line3": "المفضَّل",
    "hero.subtitle":
      "لوحات LED ومجسمات ثلاثية الأبعاد وبضائع حصرية مستوحاة من ملاحمك وأنيمي وأفلامك المفضلة.",
    "hero.cta": "استكشاف المتجر",
    "cat.label": "فئاتنا",
    "cat.title": "اجمع شغفك",
    "cat.loved": "المقربون",
    "cat.anime": "أنيمي",
    "cat.cinema": "أفلام ومسلسلات",
    "cat.gaming": "ألعاب",
    "cat.merch": "بضائع",
    "cat.explore": "استكشف",
    "prod.label": "منتجات مميزة",
    "prod.title": "الأحدث",
    "prod.viewAll": "عرض جميع المنتجات",
    "hero.f1title": "تصميم حصري",
    "hero.f1sub": "قطع فريدة",
    "hero.f2title": "صنع يدويًا",
    "hero.f2sub": "بحب واتقان",
    "hero.f3title": "إضاءة LED",
    "hero.f3sub": "تقنية وفن",
    "about.label": "من نحن",
    "about.title": "صُنع بواسطة المعجبين،\nللمعجبين",
    "about.text":
      "في Galaxy Craft نصنع قطعًا فريدة تجمع بين الفن والتقنية والشغف.",
    "about.cta": "قصتنا",
    "auth.login": "تسجيل الدخول",
    "auth.logout": "تسجيل الخروج",
    "auth.modal.title": "GALAXY CRAFT",
    "auth.modal.subtitle": "سجّل الدخول أو أنشئ حسابك.",
    "auth.google": "المتابعة مع Google",
    "auth.github": "المتابعة مع GitHub",
    "auth.discord": "المتابعة مع Discord",
    "auth.terms": "بمتابعة ذلك، فإنك توافق على شروط الخدمة وسياسة الخصوصية.",
    "footer.nl.title": "اشترك واحصل على خصم 10٪",
    "footer.nl.placeholder": "بريدك الإلكتروني",
    "footer.copy": "© 2024 Galaxy Craft. جميع الحقوق محفوظة.",
    "lang.label": "اللغة",
    "toast.sub.ok": "تم الاشتراك!",
    "toast.sub.ok.msg": "شكرًا! تحقق من بريدك.",
    "demo.mode": "وضع التجريب",
    "demo.msg": "قم بتهيئة Supabase لتفعيل هذه الميزة.",
  },
};

/* Fallback to Spanish for missing keys */
function t(key) {
  const lang = currentLang || "es";
  return (T[lang] && T[lang][key]) || T["es"][key] || key;
}

/* ══════════════════════════════════════════════
   I18N SYSTEM
══════════════════════════════════════════════ */
let currentLang = localStorage.getItem("gc-lang") || "es";

function setLanguage(lang) {
  if (!T[lang]) return;
  currentLang = lang;
  localStorage.setItem("gc-lang", lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  /* Update all data-i18n elements */
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = t(key);
    if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
      /* skip – handled by placeholder */
    } else {
      el.innerHTML = val.replace(/\n/g, "<br/>");
    }
  });

  /* Update placeholder attributes */
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.getAttribute("data-i18n-placeholder"));
  });

  /* Update active lang option */
  document.querySelectorAll(".lang-option").forEach((o) => {
    o.classList.toggle("active", o.dataset.lang === lang);
  });
  const display = document.getElementById("current-lang-display");
  if (display) display.textContent = lang.toUpperCase();

  /* Build mobile lang buttons */
  buildMobileLangButtons();
}

function buildMobileLangButtons() {
  const container = document.getElementById("mobile-lang-buttons");
  if (!container) return;
  const langs = ["es", "en", "fr", "de", "it", "pt", "ja", "zh", "ko", "ar"];
  const flags = {
    es: "🇪🇸",
    en: "🇺🇸",
    fr: "🇫🇷",
    de: "🇩🇪",
    it: "🇮🇹",
    pt: "🇵🇹",
    ja: "🇯🇵",
    zh: "🇨🇳",
    ko: "🇰🇷",
    ar: "🇸🇦",
  };
  container.innerHTML = langs
    .map(
      (l) =>
        `<button onclick="setLanguage('${l}')" style="
      background:${l === currentLang ? "rgba(212,168,75,.2)" : "rgba(255,255,255,.05)"};
      border:1px solid ${l === currentLang ? "rgba(212,168,75,.5)" : "var(--card-border)"};
      color:${l === currentLang ? "var(--gold)" : "var(--text-muted)"};
      padding:6px 10px; border-radius:6px; cursor:pointer;
      font-size:18px; transition:all .3s; line-height:1;
      " title="${l.toUpperCase()}">${flags[l]}</button>`,
    )
    .join("");
}

/* ══════════════════════════════════════════════
   TOAST SYSTEM
══════════════════════════════════════════════ */
function showToast(type, title, msg, duration = 3500) {
  const icons = { success: "✅", error: "❌", info: "⚡" };
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <div class="toast-icon">${icons[type] || "ℹ️"}</div>
    <div class="toast-text">
      <div class="toast-title">${title}</div>
      ${msg ? `<div class="toast-msg">${msg}</div>` : ""}
    </div>`;
  container.appendChild(toast);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add("show"));
  });
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 400);
  }, duration);
}

/* ══════════════════════════════════════════════
   AUTH MODAL
══════════════════════════════════════════════ */
function openAuthModal() {
  document.getElementById("auth-modal").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeAuthModal() {
  document.getElementById("auth-modal").classList.remove("open");
  document.body.style.overflow = "";
}
document.getElementById("auth-modal").addEventListener("click", (e) => {
  if (e.target.id === "auth-modal") closeAuthModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeAuthModal();
});

async function handleOAuth(provider) {
  if (!sb) {
    showToast("info", t("demo.mode"), t("demo.msg"));
    return;
  }
  const spinner = document.getElementById(`spinner-${provider}`);
  const btn = document.getElementById(`btn-${provider}`);
  if (spinner) spinner.style.display = "block";
  if (btn) btn.disabled = true;
  try {
    const { error } = await sb.auth.signInWithOAuth({
      provider,
      options: { redirectTo: window.location.origin },
    });
    if (error) throw error;
    /* Redirect happens automatically */
  } catch (err) {
    showToast("error", t("toast.auth.err"), t("toast.auth.err.msg"));
    if (spinner) spinner.style.display = "none";
    if (btn) btn.disabled = false;
  }
}

/* ══════════════════════════════════════════════
   AUTH STATE MANAGEMENT
══════════════════════════════════════════════ */
function updateAuthUI(user) {
  const authBtn = document.getElementById("auth-btn");
  const userMenu = document.getElementById("user-menu");
  if (user) {
    if (authBtn) authBtn.style.display = "none";
    if (userMenu) userMenu.style.display = "flex";
    const name =
      user.user_metadata?.full_name ||
      user.user_metadata?.name ||
      user.email?.split("@")[0] ||
      "User";
    const email = user.email || "";
    const initial = name.charAt(0).toUpperCase();
    const dn = document.getElementById("user-display-name");
    const de = document.getElementById("user-display-email");
    const ui = document.getElementById("user-initial");
    if (dn) dn.textContent = name;
    if (de) de.textContent = email;
    if (ui) ui.textContent = initial;
  } else {
    if (authBtn) authBtn.style.display = "flex";
    if (userMenu) userMenu.style.display = "none";
  }
}

async function handleSignOut() {
  if (!sb) {
    showToast("info", t("demo.mode"), t("demo.msg"));
    return;
  }
  await sb.auth.signOut();
  updateAuthUI(null);
  showToast("info", t("toast.signout"), t("toast.signout.msg"));
}

function toggleUserMenu() {
  document.getElementById("user-menu")?.classList.toggle("open");
}

/* Init auth state */
async function initAuth() {
  if (!sb) return;
  try {
    const {
      data: { session },
    } = await sb.auth.getSession();
    if (session?.user) {
      updateAuthUI(session.user);
      showToast("success", t("toast.auth.ok"), t("toast.auth.ok.msg"));
    }
    sb.auth.onAuthStateChange((_event, session) => {
      updateAuthUI(session?.user || null);
    });
  } catch (e) {
    console.warn("Auth init error:", e);
  }
}

/* ══════════════════════════════════════════════
   NEWSLETTER SUBSCRIPTION (Supabase)
══════════════════════════════════════════════ */
async function handleNewsletter(e) {
  e.preventDefault();
  const input = document.getElementById("nl-email");
  const btn = document.getElementById("nl-btn");
  const icon = document.getElementById("nl-icon");
  const email = input.value.trim();
  if (!email) return;

  /* Visual feedback */
  btn.disabled = true;
  icon.className = "fas fa-spinner fa-spin";

  if (!sb) {
    setTimeout(() => {
      icon.className = "fas fa-check";
      btn.style.background = "var(--green)";
      input.value = "";
      input.placeholder = t("toast.sub.ok");
      showToast("info", t("demo.mode"), t("demo.msg"));
      setTimeout(() => {
        icon.className = "fas fa-arrow-right";
        btn.style.background = "";
        btn.disabled = false;
        input.placeholder = t("footer.nl.placeholder");
      }, 3000);
    }, 800);
    return;
  }

  try {
    const { error } = await sb
      .from("subscribers")
      .insert({ email, lang: currentLang });
    if (error) {
      if (error.code === "23505") {
        /* unique violation */
        showToast("info", t("toast.sub.dup"), t("toast.sub.dup.msg"));
      } else {
        throw error;
      }
      icon.className = "fas fa-times";
      btn.style.background = "var(--red)";
    } else {
      icon.className = "fas fa-check";
      btn.style.background = "var(--green)";
      input.value = "";
      input.placeholder = t("toast.sub.ok");
      showToast("success", t("toast.sub.ok"), t("toast.sub.ok.msg"));
    }
  } catch (err) {
    showToast("error", t("toast.sub.err"), t("toast.sub.err.msg"));
    icon.className = "fas fa-times";
    btn.style.background = "var(--red)";
    console.error("Newsletter error:", err);
  }
  setTimeout(() => {
    icon.className = "fas fa-arrow-right";
    btn.style.background = "";
    btn.disabled = false;
    input.placeholder = t("footer.nl.placeholder");
  }, 3000);
}

/* ══════════════════════════════════════════════
   MOBILE MENU
══════════════════════════════════════════════ */
function toggleMobileMenu() {
  const drawer = document.getElementById("mobile-drawer");
  const overlay = document.getElementById("mobile-overlay");
  const ham = document.getElementById("hamburger");
  const open = drawer.classList.toggle("open");
  overlay.classList.toggle("open", open);
  ham.classList.toggle("open", open);
  document.body.style.overflow = open ? "hidden" : "";
  if (open) overlay.style.display = "block";
  else
    setTimeout(() => {
      overlay.style.display = "";
    }, 350);
}
function closeMobileMenu() {
  const drawer = document.getElementById("mobile-drawer");
  const overlay = document.getElementById("mobile-overlay");
  const ham = document.getElementById("hamburger");
  drawer.classList.remove("open");
  overlay.classList.remove("open");
  ham.classList.remove("open");
  document.body.style.overflow = "";
  setTimeout(() => {
    overlay.style.display = "";
  }, 350);
}

/* ══════════════════════════════════════════════
   LANGUAGE SELECTOR EVENTS
══════════════════════════════════════════════ */
document.querySelectorAll(".lang-option").forEach((opt) => {
  opt.addEventListener("click", () => {
    setLanguage(opt.dataset.lang);
    /* Close dropdown */
    document.getElementById("lang-selector").classList.remove("open");
  });
});
/* Toggle on mobile tap */
document.getElementById("lang-selector").addEventListener("click", (e) => {
  if (window.innerWidth <= 768) {
    document.getElementById("lang-selector").classList.toggle("open");
  }
});

/* ══════════════════════════════════════════════
   INTERSECTION OBSERVER (animations)
══════════════════════════════════════════════ */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
);
document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));

/* ══════════════════════════════════════════════
   HERO DOTS
══════════════════════════════════════════════ */
const dots = document.querySelectorAll(".dot");
dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    dots.forEach((d) => d.classList.remove("active"));
    dot.classList.add("active");
  });
});
let dotIndex = 1;
setInterval(() => {
  dots.forEach((d) => d.classList.remove("active"));
  dotIndex = (dotIndex + 1) % dots.length;
  dots[dotIndex].classList.add("active");
}, 4000);

/* ══════════════════════════════════════════════
   WISHLIST
══════════════════════════════════════════════ */
document.querySelectorAll(".wishlist-btn").forEach((btn) => {
  btn.addEventListener("click", function (e) {
    e.stopPropagation();
    const icon = this.querySelector("i");
    const liked = icon.classList.contains("far");
    icon.classList.toggle("far", !liked);
    icon.classList.toggle("fas", liked);
    this.style.color = liked ? "var(--red)" : "";
    this.style.borderColor = liked ? "var(--red)" : "";
    this.style.background = liked ? "rgba(231,76,60,.15)" : "";
  });
});

/* ══════════════════════════════════════════════
   ADD TO CART
══════════════════════════════════════════════ */
let cartCount = 0;
document.querySelectorAll(".add-cart-btn").forEach((btn) => {
  btn.addEventListener("click", function (e) {
    e.stopPropagation();
    const orig = this.innerHTML;
    this.innerHTML = '<i class="fas fa-check"></i>';
    this.style.cssText =
      "background:var(--green);border-color:var(--green);color:#fff;";
    cartCount++;
    const badge = document.getElementById("cart-count");
    if (badge) {
      badge.textContent = cartCount;
      badge.style.transform = "scale(1.4)";
      setTimeout(() => (badge.style.transform = "scale(1)"), 200);
    }
    setTimeout(() => {
      this.innerHTML = orig;
      this.style.cssText = "";
    }, 1400);
  });
});

/* ══════════════════════════════════════════════
   HEADER SCROLL
══════════════════════════════════════════════ */
window.addEventListener(
  "scroll",
  () => {
    const h = document.getElementById("main-header");
    const scrolled = window.pageYOffset > 80;
    h.style.background = scrolled ? "rgba(10,10,15,.99)" : "rgba(10,10,15,.95)";
    h.style.boxShadow = scrolled ? "0 4px 30px rgba(0,0,0,.4)" : "none";
  },
  { passive: true },
);

/* ══════════════════════════════════════════════
   INIT
══════════════════════════════════════════════ */
document.addEventListener("DOMContentLoaded", () => {
  setLanguage(currentLang);
  initAuth();
  buildMobileLangButtons();
});
