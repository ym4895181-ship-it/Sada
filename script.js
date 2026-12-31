
let currentLanguage = localStorage.getItem("sada_language") || "ar";
let currentCategory = "all";

const languageBtn = document.getElementById("languageBtn");
const searchInput = document.getElementById("searchInput");
const selectedCategory = document.getElementById("selectedCategory");

const categoryCards = document.querySelectorAll(".category-card");

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("categorySidebar");
const sidebarClose = document.getElementById("sidebarClose");
const sidebarBackdrop = document.getElementById("sidebarBackdrop");

const categoryNames = {
  all: { ar: "الكل", en: "All" },
  cinematic: { ar: "سينمائية", en: "Cinematic" },
  horror: { ar: "رعب وغموض", en: "Horror & Mystery" },
  nature: { ar: "الطبيعة", en: "Nature" },
  transitions: { ar: "انتقالات", en: "Transitions" },
  gaming: { ar: "ألعاب", en: "Gaming" },
  ambient: { ar: "أجواء وخلفيات", en: "Ambient" },
  everyday: { ar: "أصوات يومية", en: "Everyday sounds" }
};

// تغيير اللغة
function applyLanguage() {
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";

  languageBtn.textContent = currentLanguage === "ar" ? "EN" : "العربية";

  document.querySelectorAll("[data-ar]").forEach(element => {
    element.textContent = element.dataset[currentLanguage];
  });

  searchInput.placeholder =
    searchInput.dataset[currentLanguage + "Placeholder"];

  selectedCategory.textContent =
    categoryNames[currentCategory][currentLanguage];

  document.title = currentLanguage === "ar" ? "صدى" : "Sada";

  menuToggle.setAttribute(
    "aria-label",
    currentLanguage === "ar"
      ? "فتح قائمة التصنيفات"
      : "Open categories menu"
  );

  sidebarClose.setAttribute(
    "aria-label",
    currentLanguage === "ar"
      ? "إغلاق القائمة"
      : "Close menu"
  );

  localStorage.setItem("sada_language", currentLanguage);
}

// زر تغيير اللغة
languageBtn.addEventListener("click", () => {
  currentLanguage = currentLanguage === "ar" ? "en" : "ar";
  applyLanguage();
});

// فتح القائمة الجانبية
function openSidebar() {
  sidebar.classList.add("open");
  sidebarBackdrop.classList.add("show");
  menuToggle.classList.add("active");

  menuToggle.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
}

// إغلاق القائمة الجانبية
function closeSidebar() {
  sidebar.classList.remove("open");
  sidebarBackdrop.classList.remove("show");
  menuToggle.classList.remove("active");

  menuToggle.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

// زر القائمة
menuToggle.addEventListener("click", () => {
  if (sidebar.classList.contains("open")) {
    closeSidebar();
  } else {
    openSidebar();
  }
});

// زر الإغلاق
sidebarClose.addEventListener("click", closeSidebar);

// الضغط خارج القائمة
sidebarBackdrop.addEventListener("click", closeSidebar);

// إغلاق القائمة بزر Escape
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeSidebar();
  }
});

// اختيار التصنيف
categoryCards.forEach(card => {
  card.addEventListener("click", () => {
    currentCategory = card.dataset.category;

    categoryCards.forEach(item => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });

    card.classList.add("active");
    card.setAttribute("aria-pressed", "true");

    selectedCategory.textContent =
      categoryNames[currentCategory][currentLanguage];

    closeSidebar();
  });
});

// إغلاق القائمة عند الضغط على روابط التنقل
document.querySelectorAll(".nav-links a, .logo, .hero-button, .footer-brand")
  .forEach(link => {
    link.addEventListener("click", closeSidebar);
  });

// البحث جاهز لإضافة المؤثرات الصوتية لاحقًا
searchInput.addEventListener("input", () => {
  // سيتم ربط البحث بالمؤثرات عند إضافتها للمكتبة.
});

// تطبيق اللغة عند بداية التشغيل
applyLanguage();
