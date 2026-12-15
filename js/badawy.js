// =====================================================================
//  1) اللغتان (عربي / English) وتبديل الاتجاه
//  2) قائمة الموبايل
//  3) الآراء: Firebase Realtime Database (نفس القاعدة ونفس المسار portfolio_comments)
// =====================================================================

// سكريبت عادي (غير module) ليعمل حتى لو فُتح الملف مباشرة من الجهاز
(() => {
"use strict";

const T = {
    ar: {
        "meta.title": "محمود بدوي | مطوّر ويب ومهندس برمجيات",
        "meta.desc": "مطوّر ويب Full-Stack يبني مواقع وأنظمة حجز ولوحات تحكم لشركات السياحة والفنادق.",
        "lang.other": "English",
        "lang.aria": "Switch to English",
        "brand": "م. محمود بدوي",
        "nav.skip": "انتقل إلى المحتوى",
        "nav.aria": "القائمة الرئيسية",
        "nav.menu": "القائمة",
        "nav.about": "نبذة",
        "nav.skills": "المهارات",
        "nav.projects": "الأعمال",
        "nav.reviews": "الآراء",
        "nav.contact": "تواصل معي",

        "hero.role": "مهندس برمجيات ومطوّر ويب Full-Stack",
        "hero.title": "مواقع وأنظمة حجز متكاملة لشركات السياحة والفنادق",
        "hero.lead": "أصمّم وأبرمج كل مشروع من الصفر، بكود نظيف وسريع وآمن، مع لوحة تحكم تتيح لك إدارة موقعك بسهولة.",
        "hero.cta1": "استعرض الأعمال",
        "hero.cta2": "تواصل معي",
        "hero.edu": "طالب حاسبات ومعلومات بالجامعة العربية المفتوحة (AOU)",
        "hero.alt": "المهندس محمود بدوي",

        "about.title": "نبذة",
        "about.text": "أنا محمود بدوي، مبرمج ويب Full-Stack وطالب حاسبات ومعلومات بالجامعة العربية المفتوحة. أركّز على بناء المواقع والأنظمة الخاصة من الصفر بكود نظيف وسريع، يناسب احتياجات العمل الحقيقية ويقوم على أساس برمجي سليم.",

        "skills.title": "المهارات التقنية",
        "skills.s1.title": "الأنظمة والمنصات المتكاملة",
        "skills.s1.text": "تطوير تطبيقات ويب متكاملة من الصفر، مثل أنظمة الحجز الرقمية والمنصات التعليمية ولوحات التحكم الديناميكية، مرتبطة بقواعد بيانات آمنة.",
        "skills.s2.title": "تطوير الواجهات (Front-End)",
        "skills.s2.text": "واجهات مستخدم احترافية وسلسة، متجاوبة مع جميع الأجهزة، لتجربة تصفح مريحة وواضحة.",
        "skills.s3.title": "البرمجة الخلفية وقواعد البيانات",
        "skills.s3.text": "خوادم سريعة ومعالجة آمنة للبيانات باستخدام PHP وMySQL، مع تنظيم قواعد البيانات وحمايتها.",
        "skills.tools": "الأدوات",

        "projects.title": "الأعمال المنفّذة",
        "projects.sub": "مواقع منشورة وتعمل حالياً، يمكنك زيارتها ومعاينتها مباشرة.",
        "projects.visit": "زيارة الموقع",
        "p.eden.kind": "فنادق وضيافة",
        "p.eden.desc": "نظام متكامل لفندق على البر الغربي بالأقصر، بواجهة أمامية وخلفية: حجز غرف إلكتروني، ولوحة تحكم لإدارة الأسعار والحجوزات وإعدادات الموقع.",
        "p.sky.kind": "سياحة ورحلات",
        "p.sky.desc": "موقع لشركة سياحة ورحلات بنظام حجز كامل عبر الموقع، وصفحة إدارة مخصصة للتحكم في الرحلات والحجوزات.",
        "p.ai.kind": "منصات رقمية",
        "p.ai.desc": "منصة رقمية متكاملة في مجال الأصول الرقمية، مدعومة بالذكاء الاصطناعي.",
        "p.ovia.kind": "سياحة ونقل",
        "p.ovia.desc": "موقع لشركة سياحة تقدّم خدمات النقل بأسطول سيارات وجولات سياحية في عدد من المحافظات المصرية.",
        "p.sun.kind": "سياحة داخل مصر",
        "p.sun.desc": "منصة سياحية متكاملة لحجز الرحلات والجولات داخل مصر.",
        "cta.title": "مشروعك القادم",
        "cta.text": "هل لديك فكرة لموقع أو نظام حجز؟ لنبدأ بمناقشتها.",
        "cta.btn": "ابدأ المحادثة",

        "reviews.title": "آراء العملاء والزوار",
        "reviews.sub": "شاركنا رأيك أو استفسارك حول الخدمات، وسيظهر هنا لجميع الزوار.",
        "reviews.name": "الاسم",
        "reviews.message": "رأيك أو استفسارك",
        "reviews.submit": "نشر الرأي",
        "reviews.loading": "جارٍ تحميل الآراء…",
        "reviews.empty": "لا توجد آراء بعد. كن أول من يشاركنا رأيه.",
        "reviews.loaderr": "تعذّر تحميل الآراء حالياً. حدّث الصفحة وحاول مجدداً.",
        "reviews.visitor": "زائر",
        "status.missing": "يرجى كتابة الاسم والرأي أولاً.",
        "status.sending": "جارٍ النشر…",
        "status.ok": "تم نشر رأيك. شكراً لك.",
        "status.err": "تعذّر النشر. تحقّق من اتصالك بالإنترنت وحاول مرة أخرى.",

        "contact.title": "تواصل معي",
        "contact.text": "لديك مشروع أو فكرة؟ راسلني على واتساب أو اتصل بي مباشرة، وسأرد عليك بالتفاصيل والتكلفة.",
        "contact.phone": "010 9121 7166",
        "contact.wa": "واتساب",
        "contact.call": "اتصال مباشر",
        "contact.fbpage": "صفحة فيسبوك",
        "contact.fbprofile": "الحساب الشخصي على فيسبوك",
        "contact.tg": "تيليجرام",
        "contact.ig": "إنستجرام",
        "footer.note": "هذا الموقع من تصميمي وبرمجتي بالكامل. إن أعجبك مستواه، يسعدني أن أبني لك موقعاً بنفس الجودة.",
        "footer.copy": "© 2026 المهندس محمود بدوي. جميع الحقوق محفوظة."
    },

    en: {
        "meta.title": "Mahmoud Badawy | Web Developer & Software Engineer",
        "meta.desc": "Full-stack web developer building websites, booking systems and admin dashboards for travel companies and hotels.",
        "lang.other": "العربية",
        "lang.aria": "التبديل إلى العربية",
        "brand": "Mahmoud Badawy",
        "nav.skip": "Skip to content",
        "nav.aria": "Main navigation",
        "nav.menu": "Menu",
        "nav.about": "About",
        "nav.skills": "Skills",
        "nav.projects": "Projects",
        "nav.reviews": "Reviews",
        "nav.contact": "Contact",

        "hero.role": "Software engineer and full-stack web developer",
        "hero.title": "Websites and booking systems for travel companies and hotels",
        "hero.lead": "I design and build every project from scratch with clean, fast and secure code, plus an admin dashboard that lets you manage your site with ease.",
        "hero.cta1": "View projects",
        "hero.cta2": "Get in touch",
        "hero.edu": "Computing and Information student at the Arab Open University (AOU)",
        "hero.alt": "Eng. Mahmoud Badawy",

        "about.title": "About",
        "about.text": "I'm Mahmoud Badawy, a full-stack web developer and a computing student at the Arab Open University. I focus on building custom websites and systems from scratch with clean, fast code that fits real business needs and rests on a solid technical foundation.",

        "skills.title": "Technical skills",
        "skills.s1.title": "Complete systems and platforms",
        "skills.s1.text": "End-to-end web applications built from scratch, such as online booking systems, learning platforms and dynamic dashboards, connected to secure databases.",
        "skills.s2.title": "Front-end development",
        "skills.s2.text": "Polished, smooth user interfaces that adapt to every device, for a clear and comfortable browsing experience.",
        "skills.s3.title": "Back-end and databases",
        "skills.s3.text": "Fast servers and secure data handling with PHP and MySQL, with well-structured, protected databases.",
        "skills.tools": "Tools",

        "projects.title": "Selected work",
        "projects.sub": "Live websites you can visit and explore right now.",
        "projects.visit": "Visit site",
        "p.eden.kind": "Hotels and hospitality",
        "p.eden.desc": "A complete system for a hotel on Luxor's West Bank, front end and back end: online room booking and an admin dashboard to manage rates, reservations and site settings.",
        "p.sky.kind": "Travel and tours",
        "p.sky.desc": "A website for a travel company with a complete online booking system and a dedicated admin page to manage trips and reservations.",
        "p.ai.kind": "Digital platforms",
        "p.ai.desc": "An integrated digital-assets platform powered by artificial intelligence.",
        "p.ovia.kind": "Tourism and transport",
        "p.ovia.desc": "A website for a tourism company offering car-fleet transport and guided tours across several Egyptian governorates.",
        "p.sun.kind": "Travel in Egypt",
        "p.sun.desc": "A complete travel platform for booking trips and tours within Egypt.",
        "cta.title": "Your next project",
        "cta.text": "Have an idea for a website or booking system? Let's talk it through.",
        "cta.btn": "Start a conversation",

        "reviews.title": "Client and visitor reviews",
        "reviews.sub": "Share your feedback or a question about the services. It will appear here for all visitors.",
        "reviews.name": "Name",
        "reviews.message": "Your feedback or question",
        "reviews.submit": "Post",
        "reviews.loading": "Loading reviews…",
        "reviews.empty": "No reviews yet. Be the first to share yours.",
        "reviews.loaderr": "Couldn't load reviews right now. Refresh the page and try again.",
        "reviews.visitor": "Visitor",
        "status.missing": "Please enter your name and message first.",
        "status.sending": "Posting…",
        "status.ok": "Your feedback was posted. Thank you.",
        "status.err": "Couldn't post. Check your internet connection and try again.",

        "contact.title": "Contact",
        "contact.text": "Have a project or an idea? Message me on WhatsApp or call directly, and I'll reply with details and a quote.",
        "contact.phone": "+20 109 121 7166",
        "contact.wa": "WhatsApp",
        "contact.call": "Call now",
        "contact.fbpage": "Facebook page",
        "contact.fbprofile": "Facebook profile",
        "contact.tg": "Telegram",
        "contact.ig": "Instagram",
        "footer.note": "This site is designed and built entirely by me. If you like the standard, I'd be glad to build yours to the same quality.",
        "footer.copy": "© 2026 Mahmoud Badawy. All rights reserved."
    }
};

const html = document.documentElement;
const $ = (id) => document.getElementById(id);
const langBtn = $("langBtn");
const langLabel = $("langLabel");
const menuBtn = $("menuBtn");
const nav = $("nav");
const list = $("commentsContainer");
const form = $("commentForm");
const submitBtn = $("submitBtn");
const statusEl = $("formStatus");
const section = $("reviews");

let lang = "ar";
try {
    const saved = localStorage.getItem("lang");
    if (saved === "ar" || saved === "en") lang = saved;
} catch (e) { /* التخزين غير متاح: نكمل بالعربية */ }

const t = (key) => (T[lang] && T[lang][key]) || T.ar[key] || key;

// حالة الآراء والنموذج، لإعادة رسمها عند تغيير اللغة
let commentsState = { kind: "loading", data: null };
let statusState = { key: "", cls: "" };

function setStatus(key, cls) {
    statusState = { key, cls };
    statusEl.className = "status" + (cls ? " " + cls : "");
    statusEl.textContent = key ? t(key) : "";
}

function renderComments() {
    list.textContent = "";
    const note = (key) => {
        const p = document.createElement("p");
        p.className = "comments-note";
        p.textContent = t(key);
        list.appendChild(p);
    };

    if (commentsState.kind === "loading") return note("reviews.loading");
    if (commentsState.kind === "error") return note("reviews.loaderr");

    const items = Object.values(commentsState.data || {})
        .filter((c) => c && typeof c === "object")
        .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
    if (!items.length) return note("reviews.empty");

    const fmt = new Intl.DateTimeFormat(lang === "ar" ? "ar-EG" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
    const frag = document.createDocumentFragment();

    for (const c of items) {
        const name = String(c.name || "").trim() || t("reviews.visitor");

        const art = document.createElement("article");
        art.className = "comment";

        const avatar = document.createElement("span");
        avatar.className = "avatar";
        avatar.setAttribute("aria-hidden", "true");
        avatar.textContent = Array.from(name)[0].toUpperCase();

        const body = document.createElement("div");
        const head = document.createElement("div");
        head.className = "comment-head";

        // textContent فقط: لا يمكن لأي زائر حقن كود داخل الصفحة
        const nameEl = document.createElement("strong");
        nameEl.className = "comment-name";
        nameEl.dir = "auto";
        nameEl.textContent = name;
        head.appendChild(nameEl);

        if (c.timestamp) {
            const d = new Date(c.timestamp);
            const time = document.createElement("time");
            time.className = "comment-date";
            time.dateTime = d.toISOString();
            time.textContent = fmt.format(d);
            head.appendChild(time);
        }

        const text = document.createElement("p");
        text.className = "comment-text";
        text.dir = "auto";
        text.textContent = String(c.text || "");

        body.append(head, text);
        art.append(avatar, body);
        frag.appendChild(art);
    }
    list.appendChild(frag);
}

function applyLang(next, persist) {
    lang = next;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";

    document.title = t("meta.title");
    const setMeta = (sel, val) => { const m = document.querySelector(sel); if (m) m.setAttribute("content", val); };
    setMeta('meta[name="description"]', t("meta.desc"));
    setMeta('meta[property="og:title"]', t("meta.title"));
    setMeta('meta[property="og:description"]', t("meta.desc"));

    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => { el.setAttribute("alt", t(el.dataset.i18nAlt)); });

    // الزر يعرض اللغة الأخرى بكتابتها الأصلية
    langLabel.textContent = t("lang.other");
    langBtn.lang = lang === "ar" ? "en" : "ar";
    langBtn.setAttribute("aria-label", t("lang.aria"));

    setStatus(statusState.key, statusState.cls);
    renderComments();
    if (persist) {
        try { localStorage.setItem("lang", lang); } catch (e) { /* تجاهل */ }
    }
}

langBtn.addEventListener("click", () => applyLang(lang === "ar" ? "en" : "ar", true));
applyLang(lang, false);

// ---------- قائمة الموبايل ----------
function setMenu(open) {
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
}
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
window.matchMedia("(min-width: 861px)").addEventListener("change", () => setMenu(false));

// ---------- Firebase (يُحمَّل عند الاقتراب من قسم الآراء لتخفيف أول تحميل) ----------
const firebaseConfig = {
    apiKey: "AIzaSyDCuv6hvEsGtAceLrjiqF2WTYVQlqP_iM4",
    authDomain: "portfolio-comments-daa5e.firebaseapp.com",
    databaseURL: "https://portfolio-comments-daa5e-default-rtdb.firebaseio.com",
    projectId: "portfolio-comments-daa5e",
    storageBucket: "portfolio-comments-daa5e.firebasestorage.app",
    messagingSenderId: "4252694929",
    appId: "1:4252694929:web:188950f43d308f07854238",
    measurementId: "G-T9SBY7FSY3"
};
const FB = "https://www.gstatic.com/firebasejs/10.7.1/";
let dbPromise = null;

function loadDb() {
    if (dbPromise) return dbPromise;
    dbPromise = Promise.all([import(FB + "firebase-app.js"), import(FB + "firebase-database.js")])
        .then(([appMod, dbMod]) => {
            const db = dbMod.getDatabase(appMod.initializeApp(firebaseConfig));
            const commentsRef = dbMod.ref(db, "portfolio_comments");
            dbMod.onValue(
                commentsRef,
                (snap) => { commentsState = { kind: "ready", data: snap.val() }; renderComments(); },
                () => { commentsState = { kind: "error", data: null }; renderComments(); }
            );
            return { push: dbMod.push, commentsRef };
        })
        .catch((err) => {
            console.error(err);
            dbPromise = null;
            commentsState = { kind: "error", data: null };
            renderComments();
            throw err;
        });
    return dbPromise;
}

if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) { io.disconnect(); loadDb().catch(() => {}); }
    }, { rootMargin: "600px 0px" });
    io.observe(section);
} else {
    loadDb().catch(() => {});
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const nameInput = $("visitorName");
    const msgInput = $("visitorMessage");
    const name = nameInput.value.trim();
    const text = msgInput.value.trim();

    if (!name || !text) { setStatus("status.missing", "err"); return; }

    submitBtn.disabled = true;
    setStatus("status.sending", "");
    try {
        const { push, commentsRef } = await loadDb();
        await push(commentsRef, { name, text, timestamp: Date.now() });
        nameInput.value = "";
        msgInput.value = "";
        setStatus("status.ok", "ok");
    } catch (err) {
        console.error("Error adding comment:", err);
        setStatus("status.err", "err");
    } finally {
        submitBtn.disabled = false;
    }
});
})();
