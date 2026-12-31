let currentLanguage = localStorage.getItem("sada_language") || "ar";

const languageBtn = document.getElementById("languageBtn");
const searchInput = document.getElementById("searchInput");
const selectedCategory = document.getElementById("selectedCategory");
const categoryCards = document.querySelectorAll(".category-card");

let currentCategory = "all";

const categoryNames = {
  all: {
    ar: "الكل",
    en: "All"
  },
  cinematic: {
    ar: "سينمائية",
    en: "Cinematic"
  },
  horror: {
    ar: "رعب وغموض",
    en: "Horror & Mystery"
  },
  nature: {
    ar: "الطبيعة",
    en: "Nature"
  },
  transitions: {
    ar: "انتقالات",
    en: "Transitions"
  },
  gaming: {
    ar: "ألعاب",
    en: "Gaming"
  },
  ambient: {
    ar: "أجواء وخلفيات",
    en: "Ambient"
  },
  everyday: {
    ar: "أصوات يومية",
    en: "Everyday sounds"
  }
};

function applyLanguage() {
  document.documentElement.lang = currentLanguage;

  document.documentElement.dir =
    currentLanguage === "ar" ? "rtl" : "ltr";

  languageBtn.textContent =
    currentLanguage === "ar" ? "EN" : "العربية";

  document.querySelectorAll("[data-ar]").forEach(element => {
    element.textContent = element.dataset[currentLanguage];
  });

  searchInput.placeholder =
    searchInput.dataset[currentLanguage + "Placeholder"];

  selectedCategory.textContent =
    categoryNames[currentCategory][currentLanguage];

  document.title =
    currentLanguage === "ar" ? "صدى" : "Sada";

  localStorage.setItem("sada_language", currentLanguage);
}

languageBtn.addEventListener("click", () => {
  currentLanguage =
    currentLanguage === "ar" ? "en" : "ar";

  applyLanguage();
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
  });
});

// البحث جاهز لاستخدامه عند إضافة المؤثرات الصوتية
searchInput.addEventListener("input", () => {
  // سيتم ربط البحث بالمؤثرات عند إضافتها إلى المكتبة.
});

// تفعيل حالة التصنيف المختار
categoryCards.forEach(card => {
  card.setAttribute(
    "aria-pressed",
    card.dataset.category === currentCategory ? "true" : "false"
  );
});

// تشغيل الموقع باللغة المحفوظة
applyLanguage();
