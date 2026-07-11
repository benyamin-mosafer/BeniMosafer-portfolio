/* ============================================
   i18n — FA / EN / TR
   ============================================ */

const translations = {
  fa: {
    skip: "پرش به محتوا",
    menu: "منو",
    langGroup: "زبان",
    navMain: "منوی اصلی",
    brand: "بنیامین مسافر",
    brandShort: "بنیامین",
    "nav.about": "معرفی",
    "nav.skills": "مهارت‌ها",
    "nav.lab": "آزمایشگاه",
    "nav.projects": "پروژه‌ها",
    "nav.journey": "مسیر من",
    "nav.contact": "تماس",
    "tab.home": "خانه",
    "tab.about": "معرفی",
    "tab.lab": "ترمینال",
    "tab.projects": "پروژه‌ها",
    "tab.contact": "تماس",
    "hero.eyebrow": "Frontend Developer · Founder · Iran",
    "hero.headline": "کد می‌زنم تا محصول واقعی بسازم — نه فقط دمو",
    "hero.sub":
      "فرانت‌اند دولوپر و بنیان‌گذار ترکش‌شاپ. رابط‌های جسور، سریع و تبدیل‌محور می‌سازم.",
    "hero.ctaProjects": "پروژه‌ها را ببین",
    "hero.ctaContact": "ارتباط بگیر",
    "about.tag": "۰۱ — معرفی",
    "about.title": "من کی‌ام؟",
    "about.lead":
      "فرانت‌اندکار و مدیرعامل فروشگاهی که هر روز با کاربر واقعی سروکار دارد.",
    "about.p1":
      "من بنیامین مسافر هستم؛ اهل ایران، دانشجو و فرانت‌اند دولوپر. مدیر و مدیرعامل ترکش‌شاپ هم هستم — فروشگاه آنلاین تخصصی War Thunder.",
    "about.p2":
      "روی HTML، CSS و JavaScript تمرکز دارم. UI جسور، تایپوگرافی قوی و انیمیشنی می‌سازم که حس قدرت بدهد، نه شلوغی.",
    "about.p3":
      "از لندینگ شخصی تا فروشگاه کامل، هدفم یکی‌ست: تجربه‌ای که کاربر یادش بماند و اقدام کند.",
    "about.factRole": "نقش",
    "about.factRoleVal": "CEO",
    "about.factLoc": "محل",
    "about.factLocVal": "ایران",
    "about.factFocus": "تمرکز",
    "about.factFocusVal": "Frontend",
    "about.factStatus": "وضعیت",
    "about.factStatusVal": "دانشجو",
    "about.visualCap": "علاقه به نبرد هوایی — الهام اصلی ترکش‌شاپ",
    "about.visualBadge": "War Thunder",
    "interests.title": "علاقه‌ها",
    "interests.history": "تاریخ",
    "interests.historyDesc":
      "داستان تمدن‌ها، جنگ‌ها و آدم‌هایی که مسیر دنیا را عوض کردند.",
    "interests.wt": "War Thunder",
    "interests.wtDesc":
      "عاشق نبرد هوایی و زرهی‌ام — و همین علاقه، ترکش‌شاپ را ساخت.",
    "interests.ui": "UI جسور",
    "interests.uiDesc":
      "طراحی‌هایی که مثل بیلبورد دیده می‌شوند و مثل محصول کار می‌کنند.",
    "interests.code": "کدنویسی",
    "interests.codeDesc":
      "ساخت تجربه تعاملی با HTML، CSS و JavaScript خالص.",
    "skills.tag": "۰۲ — مهارت‌ها",
    "skills.title": "با چی می‌سازم؟",
    "skills.lead": "ابزارهایی که هر روز محصول واقعی با آن‌ها بیرون می‌آید.",
    "skills.responsive": "Responsive Design",
    "skills.ui": "UI / UX",
    "lab.tag": "۰۳ — آزمایشگاه",
    "lab.title": "BM Terminal",
    "lab.lead": "ترمینال زنده بنویس. دستور بزن و ببین کد چطور جواب می‌دهد.",
    "lab.inputLabel": "دستور",
    "lab.placeholder": "help را تایپ کن…",
    "lab.welcome":
      "BM Terminal v2.0 — بنویس help برای ۲۰ دستور. Tab برای تکمیل خودکار، فلش بالا برای تاریخچه.",
    "lab.unknown": "دستور ناشناخته. help را امتحان کن.",
    "projects.tag": "۰۴ — پروژه‌ها",
    "projects.title": "محصولاتی که ساختم",
    "projects.lead": "از فروشگاه واقعی تا برند شخصی — کارهایی که آنلاین‌اند.",
    "projects.featured": "پروژه اصلی · مدیرعامل",
    "projects.live": "آنلاین",
    "projects.demo": "دمو",
    "projects.visit": "مشاهده سایت",
    "projects.cta": "سفارش مشابه",
    "projects.p1.kicker": "فروشگاه تخصصی War Thunder",
    "projects.p1.title": "ترکش‌شاپ — Tarkesh Shop",
    "projects.p1.role": "مدیر و مدیرعامل فروشگاه",
    "projects.p1.desc":
      "فروشگاه آنلاین تخصصی War Thunder برای خرید گلدن ایگل، پک‌های پریمیوم، باندل و خدمات بوستینگ — با تحویل سریع، پشتیبانی ۲۴/۷ و ضمانت بازگشت وجه.",
    "projects.p1.point1":
      "محصولات: Golden Eagles، پک پریمیوم، اکانت پریمیوم، بوستینگ",
    "projects.p1.point2": "تحویل ۲۰ دقیقه تا ۱ ساعت · پشتیبانی فارسی ۲۴ ساعته",
    "projects.p1.point3":
      "تجربه خرید کامل: لیست قیمت، نظرات مشتریان، ارتباط تلگرام و دیسکورد",
    "projects.p1.stat1": "گلدن ایگل",
    "projects.p1.stat2": "پشتیبانی",
    "projects.p1.stat3": "تحویل",
    "projects.p2.title": "سایت شخصی برند",
    "projects.p2.desc":
      "همین سایت — هویت Neo Brutalism، سه‌زبانه، ترمینال تعاملی و تمرکز روی تبدیل بازدیدکننده به پیام.",
    "projects.p3.title": "لندینگ‌های تبدیل‌محور",
    "projects.p3.desc":
      "صفحات فرود با هیرو قوی، CTA واضح و انیمیشن کنترل‌شده برای برندها و محصولات دیجیتال.",
    "journey.tag": "۰۵ — مسیر من",
    "journey.title": "مسیر تا اینجا",
    "journey.lead": "از اولین خط کد تا فروشگاه آنلاین واقعی.",
    "journey.j1.year": "شروع",
    "journey.j1.title": "ورود به وب",
    "journey.j1.desc":
      "اولین خطوط HTML و CSS — فهمیدم طراحی و کد می‌توانند یک تجربه واحد بسازند.",
    "journey.j2.year": "تمرین",
    "journey.j2.title": "ساخت و آزمون",
    "journey.j2.desc":
      "لندینگ‌ها، کامپوننت‌ها و انیمیشن‌ها. هر پروژه یک درس تازه بود.",
    "journey.j3.year": "الان",
    "journey.j3.title": "بنیان‌گذار ترکش‌شاپ",
    "journey.j3.desc":
      "مدیر و مدیرعامل ترکش‌شاپ؛ همزمان دانشجو و فرانت‌اندکار با تمرکز روی محصول واقعی.",
    "journey.j4.year": "بعدی",
    "journey.j4.title": "محصولات بزرگ‌تر",
    "journey.j4.desc":
      "گسترش ترکش‌شاپ، عمیق‌تر شدن در JavaScript و ساخت تجربه‌های وب قوی‌تر.",
    "contact.tag": "۰۶ — تماس",
    "contact.title": "با من در ارتباط باشید",
    "contact.lead": "پروژه، همکاری یا فقط یک سلام — پیام بفرست.",
    "contact.name": "نام",
    "contact.email": "ایمیل",
    "contact.message": "پیام",
    "contact.submit": "ارسال پیام",
    "contact.errName": "نام را وارد کنید",
    "contact.errEmail": "ایمیل معتبر وارد کنید",
    "contact.errMessage": "پیام را بنویسید",
    "contact.success": "مرسی! پیامت ثبت شد — به‌زودی جواب می‌دهم.",
    "contact.note":
      "برای همکاری، فریلنس، ترکش‌شاپ یا سوال فنی خوشحال می‌شوم حرف بزنیم.",
    "footer.copy": "© ۲۰۲۶ بنیامین مسافر. همه حقوق محفوظ است.",
  },

  en: {
    skip: "Skip to content",
    menu: "Menu",
    langGroup: "Language",
    navMain: "Main navigation",
    brand: "Benyamin Mosafer",
    brandShort: "Benyamin",
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.lab": "Lab",
    "nav.projects": "Projects",
    "nav.journey": "Journey",
    "nav.contact": "Contact",
    "tab.home": "Home",
    "tab.about": "About",
    "tab.lab": "Terminal",
    "tab.projects": "Projects",
    "tab.contact": "Contact",
    "hero.eyebrow": "Frontend Developer · Founder · Iran",
    "hero.headline": "I ship real products — not just demos",
    "hero.sub":
      "Frontend developer and founder of Tarkesh Shop. I build bold, fast, conversion-focused interfaces.",
    "hero.ctaProjects": "See projects",
    "hero.ctaContact": "Get in touch",
    "about.tag": "01 — About",
    "about.title": "Who I am",
    "about.lead":
      "A frontend builder and shop CEO who works with real users every day.",
    "about.p1":
      "I'm Benyamin Mosafer — from Iran, a student and frontend developer. I'm also the manager and CEO of Tarkesh Shop, a War Thunder specialty store.",
    "about.p2":
      "I focus on HTML, CSS, and JavaScript. Bold UI, strong typography, and motion that feels powerful — not noisy.",
    "about.p3":
      "From personal landings to full e-commerce, one goal: an experience people remember — and act on.",
    "about.factRole": "Role",
    "about.factRoleVal": "CEO",
    "about.factLoc": "Based",
    "about.factLocVal": "Iran",
    "about.factFocus": "Focus",
    "about.factFocusVal": "Frontend",
    "about.factStatus": "Status",
    "about.factStatusVal": "Student",
    "about.visualCap": "Passion for air combat — the spark behind Tarkesh Shop",
    "about.visualBadge": "War Thunder",
    "interests.title": "Interests",
    "interests.history": "History",
    "interests.historyDesc":
      "Civilizations, wars, and the people who changed the world's path.",
    "interests.wt": "War Thunder",
    "interests.wtDesc":
      "Air and armor combat — the passion that built Tarkesh Shop.",
    "interests.ui": "Bold UI",
    "interests.uiDesc":
      "Designs that look like billboards and work like products.",
    "interests.code": "Coding",
    "interests.codeDesc":
      "Interactive experiences with pure HTML, CSS, and JavaScript.",
    "skills.tag": "02 — Skills",
    "skills.title": "What I build with",
    "skills.lead": "Tools that ship real products every day.",
    "skills.responsive": "Responsive Design",
    "skills.ui": "UI / UX",
    "lab.tag": "03 — Lab",
    "lab.title": "BM Terminal",
    "lab.lead": "Type live commands. Watch real JavaScript respond.",
    "lab.inputLabel": "Command",
    "lab.placeholder": "Type help…",
    "lab.welcome":
      "BM Terminal v2.0 — type help for 20 commands. Tab autocompletes, ArrowUp recalls history.",
    "lab.unknown": "Unknown command. Try help.",
    "projects.tag": "04 — Projects",
    "projects.title": "Products I've shipped",
    "projects.lead": "From a live store to personal brand — work that's online.",
    "projects.featured": "Flagship · CEO",
    "projects.live": "Live",
    "projects.demo": "Demo",
    "projects.visit": "Visit site",
    "projects.cta": "Request similar",
    "projects.p1.kicker": "War Thunder specialty store",
    "projects.p1.title": "Tarkesh Shop",
    "projects.p1.role": "Manager & CEO",
    "projects.p1.desc":
      "A War Thunder specialty store for Golden Eagles, premium packs, bundles, and boosting — with fast delivery, 24/7 support, and a money-back guarantee.",
    "projects.p1.point1":
      "Products: Golden Eagles, premium packs, premium accounts, boosting",
    "projects.p1.point2": "Delivery in 20 min–1 hour · Persian support 24/7",
    "projects.p1.point3":
      "Full store UX: pricing, reviews, Telegram & Discord support",
    "projects.p1.stat1": "Golden Eagles",
    "projects.p1.stat2": "Support",
    "projects.p1.stat3": "Delivery",
    "projects.p2.title": "Personal brand site",
    "projects.p2.desc":
      "This site — Neo Brutalism, three languages, interactive terminal, and a clear path from visit to message.",
    "projects.p3.title": "Conversion landings",
    "projects.p3.desc":
      "Landing pages with strong heroes, clear CTAs, and controlled motion for brands and digital products.",
    "journey.tag": "05 — Journey",
    "journey.title": "The path here",
    "journey.lead": "From the first line of code to a live online store.",
    "journey.j1.year": "Start",
    "journey.j1.title": "Entering the web",
    "journey.j1.desc":
      "First HTML and CSS — design and code can build one experience.",
    "journey.j2.year": "Practice",
    "journey.j2.title": "Build & test",
    "journey.j2.desc":
      "Landings, components, animations. Every project taught something new.",
    "journey.j3.year": "Now",
    "journey.j3.title": "Founder of Tarkesh Shop",
    "journey.j3.desc":
      "Manager & CEO of Tarkesh Shop — student and frontend developer shipping real product.",
    "journey.j4.year": "Next",
    "journey.j4.title": "Bigger products",
    "journey.j4.desc":
      "Grow Tarkesh Shop, go deeper in JavaScript, and ship stronger web experiences.",
    "contact.tag": "06 — Contact",
    "contact.title": "Get in touch",
    "contact.lead": "A project, a collab, or just a hello — send a message.",
    "contact.name": "Name",
    "contact.email": "Email",
    "contact.message": "Message",
    "contact.submit": "Send message",
    "contact.errName": "Please enter your name",
    "contact.errEmail": "Please enter a valid email",
    "contact.errMessage": "Please write a message",
    "contact.success": "Thanks! Your message is in — I'll reply soon.",
    "contact.note":
      "Happy to talk about collabs, freelance, Tarkesh Shop, or tech questions.",
    "footer.copy": "© 2026 Benyamin Mosafer. All rights reserved.",
  },

  tr: {
    skip: "İçeriğe atla",
    menu: "Menü",
    langGroup: "Dil",
    navMain: "Ana menü",
    brand: "Benyamin Mosafer",
    brandShort: "Benyamin",
    "nav.about": "Hakkımda",
    "nav.skills": "Yetenekler",
    "nav.lab": "Lab",
    "nav.projects": "Projeler",
    "nav.journey": "Yolculuk",
    "nav.contact": "İletişim",
    "tab.home": "Ana",
    "tab.about": "Hakkımda",
    "tab.lab": "Terminal",
    "tab.projects": "Projeler",
    "tab.contact": "İletişim",
    "hero.eyebrow": "Frontend Developer · Founder · Iran",
    "hero.headline": "Gerçek ürün çıkarırım — sadece demo değil",
    "hero.sub":
      "Frontend geliştirici ve Tarkesh Shop kurucusu. Cesur, hızlı ve dönüşüm odaklı arayüzler kuruyorum.",
    "hero.ctaProjects": "Projelere bak",
    "hero.ctaContact": "İletişime geç",
    "about.tag": "01 — Hakkımda",
    "about.title": "Ben kimim?",
    "about.lead":
      "Her gün gerçek kullanıcıyla çalışan bir frontend geliştirici ve mağaza CEO'su.",
    "about.p1":
      "Ben Benyamin Mosafer — İranlıyım, öğrenci ve frontend geliştiriciyim. Ayrıca War Thunder'a özel Tarkesh Shop'un yöneticisi ve CEO'suyum.",
    "about.p2":
      "HTML, CSS ve JavaScript'e odaklanıyorum. Cesur UI, güçlü tipografi ve gürültülü değil güçlü hissettiren animasyon.",
    "about.p3":
      "Kişisel landing'den tam e-ticarete tek hedef: hatırlanan ve harekete geçiren deneyim.",
    "about.factRole": "Rol",
    "about.factRoleVal": "CEO",
    "about.factLoc": "Konum",
    "about.factLocVal": "İran",
    "about.factFocus": "Odak",
    "about.factFocusVal": "Frontend",
    "about.factStatus": "Durum",
    "about.factStatusVal": "Öğrenci",
    "about.visualCap": "Hava muharebesi tutkusu — Tarkesh Shop'un ilhamı",
    "about.visualBadge": "War Thunder",
    "interests.title": "İlgi alanları",
    "interests.history": "Tarih",
    "interests.historyDesc":
      "Medeniyetler, savaşlar ve dünyanın yolunu değiştiren insanlar.",
    "interests.wt": "War Thunder",
    "interests.wtDesc":
      "Hava ve zırh savaşları — Tarkesh Shop'u doğuran tutku.",
    "interests.ui": "Cesur UI",
    "interests.uiDesc":
      "Billboard gibi görünen, ürün gibi çalışan tasarımlar.",
    "interests.code": "Kod",
    "interests.codeDesc":
      "Saf HTML, CSS ve JavaScript ile etkileşimli deneyimler.",
    "skills.tag": "02 — Yetenekler",
    "skills.title": "Ne ile üretiyorum?",
    "skills.lead": "Her gün gerçek ürün çıkaran araçlar.",
    "skills.responsive": "Responsive Design",
    "skills.ui": "UI / UX",
    "lab.tag": "03 — Lab",
    "lab.title": "BM Terminal",
    "lab.lead": "Canlı komut yaz. Gerçek JavaScript'in cevap verdiğini gör.",
    "lab.inputLabel": "Komut",
    "lab.placeholder": "help yaz…",
    "lab.welcome":
      "BM Terminal v2.0 — 20 komut için help yaz. Tab tamamlar, yukarı ok geçmişi getirir.",
    "lab.unknown": "Bilinmeyen komut. help dene.",
    "projects.tag": "04 — Projeler",
    "projects.title": "Çıkardığım ürünler",
    "projects.lead": "Canlı mağazadan kişisel markaya — online işler.",
    "projects.featured": "Ana proje · CEO",
    "projects.live": "Canlı",
    "projects.demo": "Demo",
    "projects.visit": "Siteyi aç",
    "projects.cta": "Benzerini iste",
    "projects.p1.kicker": "War Thunder uzman mağazası",
    "projects.p1.title": "Tarkesh Shop",
    "projects.p1.role": "Yönetici & CEO",
    "projects.p1.desc":
      "War Thunder için Golden Eagle, premium paket, bundle ve boosting satan uzman mağaza — hızlı teslimat, 7/24 destek ve iade garantisi.",
    "projects.p1.point1":
      "Ürünler: Golden Eagles, premium paketler, premium hesap, boosting",
    "projects.p1.point2": "20 dk–1 saat teslimat · Farsça destek 7/24",
    "projects.p1.point3":
      "Tam mağaza deneyimi: fiyat listesi, yorumlar, Telegram & Discord",
    "projects.p1.stat1": "Golden Eagles",
    "projects.p1.stat2": "Destek",
    "projects.p1.stat3": "Teslimat",
    "projects.p2.title": "Kişisel marka sitesi",
    "projects.p2.desc":
      "Bu site — Neo Brutalism, üç dil, etkileşimli terminal ve ziyaretten mesaja net yol.",
    "projects.p3.title": "Dönüşüm landing'leri",
    "projects.p3.desc":
      "Güçlü hero, net CTA ve kontrollü animasyonla marka ve dijital ürün landing'leri.",
    "journey.tag": "05 — Yolculuk",
    "journey.title": "Buraya giden yol",
    "journey.lead": "İlk satır koddan canlı online mağazaya.",
    "journey.j1.year": "Başlangıç",
    "journey.j1.title": "Web'e giriş",
    "journey.j1.desc":
      "İlk HTML ve CSS — tasarım ve kod tek deneyim kurabilir.",
    "journey.j2.year": "Pratik",
    "journey.j2.title": "Üret & test et",
    "journey.j2.desc":
      "Landing'ler, bileşenler, animasyonlar. Her proje yeni bir dersti.",
    "journey.j3.year": "Şimdi",
    "journey.j3.title": "Tarkesh Shop kurucusu",
    "journey.j3.desc":
      "Tarkesh Shop yöneticisi & CEO'su — öğrenci ve frontend geliştirici olarak gerçek ürün çıkarıyorum.",
    "journey.j4.year": "Sonraki",
    "journey.j4.title": "Daha büyük ürünler",
    "journey.j4.desc":
      "Tarkesh Shop'u büyütmek, JS'te derinleşmek ve daha güçlü web deneyimleri.",
    "contact.tag": "06 — İletişim",
    "contact.title": "Benimle iletişime geç",
    "contact.lead": "Proje, iş birliği ya da sadece merhaba — mesaj gönder.",
    "contact.name": "İsim",
    "contact.email": "E-posta",
    "contact.message": "Mesaj",
    "contact.submit": "Mesaj gönder",
    "contact.errName": "Lütfen adınızı girin",
    "contact.errEmail": "Lütfen geçerli bir e-posta girin",
    "contact.errMessage": "Lütfen bir mesaj yazın",
    "contact.success": "Teşekkürler! Mesajın alındı — yakında döneceğim.",
    "contact.note":
      "İş birliği, freelance, Tarkesh Shop veya teknik sorular için konuşalım.",
    "footer.copy": "© 2026 Benyamin Mosafer. Tüm hakları saklıdır.",
  },
};

const LANG_META = {
  fa: { dir: "rtl", lang: "fa" },
  en: { dir: "ltr", lang: "en" },
  tr: { dir: "ltr", lang: "tr" },
};

const STORAGE_KEY = "bm-lang";

function getSavedLang() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved && translations[saved]) return saved;
  return "fa";
}

function t(key) {
  const lang = getSavedLang();
  const dict = translations[lang] || translations.fa;
  return dict[key] != null ? dict[key] : key;
}

function applyLanguage(lang) {
  const dict = translations[lang] || translations.fa;
  const meta = LANG_META[lang] || LANG_META.fa;

  document.documentElement.lang = meta.lang;
  document.documentElement.dir = meta.dir;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] != null) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key] != null) {
      el.setAttribute("placeholder", dict[key]);
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (dict[key] != null) {
      el.setAttribute("aria-label", dict[key]);
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });

  localStorage.setItem(STORAGE_KEY, lang);
  document.title =
    lang === "fa"
      ? "بنیامین مسافر | Benyamin Mosafer"
      : "Benyamin Mosafer | Frontend Developer";

  const mainNav = document.querySelector(".navbar");
  if (mainNav && dict.navMain) {
    mainNav.setAttribute("aria-label", dict.navMain);
  }

  document.dispatchEvent(new CustomEvent("bm:langchange", { detail: { lang } }));
}

function initI18n() {
  const current = getSavedLang();
  applyLanguage(current);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      if (!translations[lang]) return;
      applyLanguage(lang);
    });
  });
}

window.BM_I18N = { initI18n, applyLanguage, getSavedLang, translations, t };
