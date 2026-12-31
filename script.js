
let currentLanguage = localStorage.getItem("sada_language") || "ar";
let currentCategory = "all";

const languageBtn = document.getElementById("languageBtn");
const searchInput = document.getElementById("searchInput");
const selectedCategory = document.getElementById("selectedCategory");
const effectsGrid = document.getElementById("effectsGrid");
const effectsCount = document.getElementById("effectsCount");
const emptyState = document.getElementById("emptyState");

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

const categoryIcons = {
  cinematic: "🎬",
  horror: "🌙",
  nature: "🌿",
  transitions: "⚡",
  gaming: "🎮",
  ambient: "☁",
  everyday: "🔔"
};

const sounds = [
  {
    id: 1,
    file: "mixkit-magic-transition-sweep-presentation-2638.wav",
    category: "transitions",
    title: {
      ar: "انتقال سحري",
      en: "Magic Transition Sweep"
    },
    description: {
      ar: "مؤثر انتقال سحري سريع يضيف لمسة حركية للمشهد.",
      en: "A magical transition sweep for adding motion to a scene."
    },
    tags: {
      ar: ["سحري", "انتقال", "حركة", "عرض"],
      en: ["magic", "transition", "sweep", "presentation"]
    }
  },
  {
    id: 2,
    file: "mixkit-calm-thunderstorm-in-the-jungle-2415.wav",
    category: "nature",
    title: {
      ar: "عاصفة رعدية هادئة في الغابة",
      en: "Calm Thunderstorm in the Jungle"
    },
    description: {
      ar: "أجواء عاصفة رعدية في الغابة مع صوت المطر والرعد.",
      en: "A jungle thunderstorm ambience with rain and thunder."
    },
    tags: {
      ar: ["طبيعة", "مطر", "رعد", "غابة", "عاصفة"],
      en: ["nature", "rain", "thunder", "jungle", "storm"]
    }
  },
  {
    id: 3,
    file: "mixkit-correct-answer-tone-2870.wav",
    category: "gaming",
    title: {
      ar: "نغمة الإجابة الصحيحة",
      en: "Correct Answer Tone"
    },
    description: {
      ar: "نغمة قصيرة للإشارة إلى إجابة صحيحة أو نتيجة ناجحة.",
      en: "A short tone for indicating a correct answer or success."
    },
    tags: {
      ar: ["إجابة", "صحيحة", "نجاح", "ألعاب", "تنبيه"],
      en: ["correct", "answer", "success", "game", "notification"]
    }
  },
  {
    id: 4,
    file: "mixkit-cinematic-whoosh-deep-impact-1143.mp3",
    category: "cinematic",
    title: {
      ar: "اندفاع سينمائي عميق",
      en: "Cinematic Whoosh Deep Impact"
    },
    description: {
      ar: "اندفاع سينمائي عميق لإبراز الانتقالات واللحظات المؤثرة.",
      en: "A deep cinematic whoosh for transitions and impactful moments."
    },
    tags: {
      ar: ["سينمائي", "اندفاع", "تأثير", "مشاهد"],
      en: ["cinematic", "whoosh", "impact", "transition"]
    }
  },
  {
    id: 5,
    file: "mixkit-air-woosh-1489.wav",
    category: "transitions",
    title: {
      ar: "اندفاع هوائي سريع",
      en: "Air Whoosh"
    },
    description: {
      ar: "مؤثر اندفاع هوائي سريع يناسب الحركة والانتقالات.",
      en: "A quick air whoosh for motion and transitions."
    },
    tags: {
      ar: ["هواء", "اندفاع", "سريع", "حركة", "انتقال"],
      en: ["air", "whoosh", "fast", "motion", "transition"]
    }
  }
];

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

function normalizeText(value) {
  return String(value)
    .toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .trim();
}

function applyLanguage() {
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";

  languageBtn.textContent = currentLanguage === "ar" ? "EN" : "العربية";

  document.querySelectorAll("[data-ar][data-en]").forEach(element => {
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

  renderEffects();
}

languageBtn.addEventListener("click", () => {
  currentLanguage = currentLanguage === "ar" ? "en" : "ar";
  applyLanguage();
});

function openSidebar() {
  sidebar.classList.add("open");
  sidebarBackdrop.classList.add("show");
  menuToggle.classList.add("active");

  menuToggle.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
}

function closeSidebar() {
  sidebar.classList.remove("open");
  sidebarBackdrop.classList.remove("show");
  menuToggle.classList.remove("active");

  menuToggle.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

menuToggle.addEventListener("click", () => {
  if (sidebar.classList.contains("open")) {
    closeSidebar();
  } else {
    openSidebar();
  }
});

sidebarClose.addEventListener("click", closeSidebar);
sidebarBackdrop.addEventListener("click", closeSidebar);

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeSidebar();
});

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
    renderEffects();
  });
});

document.querySelectorAll(".nav-links a, .logo, .hero-button, .footer-brand")
  .forEach(link => {
    link.addEventListener("click", closeSidebar);
  });

searchInput.addEventListener("input", renderEffects);

function showEmptyState() {
  emptyState.hidden = false;

  const hasSearch = searchInput.value.trim().length > 0;

  document.getElementById("emptyBadge").textContent =
    currentLanguage === "ar"
      ? (hasSearch ? "لا توجد نتائج مطابقة" : "لا توجد أصوات في هذا التصنيف")
      : (hasSearch ? "No matching results" : "No sounds in this category");

  document.getElementById("emptyTitle").textContent =
    currentLanguage === "ar"
      ? (hasSearch ? "لم نعثر على أصوات مطابقة" : "لا توجد أصوات هنا حاليًا")
      : (hasSearch ? "No matching sounds found" : "No sounds here yet");

  document.getElementById("emptyDescription").textContent =
    currentLanguage === "ar"
      ? "جرّب تغيير كلمات البحث أو اختيار تصنيف آخر."
      : "Try changing your search or selecting another category.";

  document.getElementById("emptyFooter").textContent =
    currentLanguage === "ar"
      ? "استكشف مكتبة صدى"
      : "Explore the Sada library";
}

function createSoundCard(sound) {
  const title = escapeHTML(sound.title[currentLanguage]);
  const description = escapeHTML(sound.description[currentLanguage]);
  const category = escapeHTML(categoryNames[sound.category][currentLanguage]);
  const icon = categoryIcons[sound.category] || "♫";

  const tags = sound.tags[currentLanguage]
    .map(tag => `<span class="effect-tag">${escapeHTML(tag)}</span>`)
    .join("");

  const playLabel = currentLanguage === "ar" ? "تشغيل الصوت" : "Play sound";
  const downloadLabel = currentLanguage === "ar" ? "تحميل الصوت" : "Download audio";
  const durationLabel = currentLanguage === "ar" ? "المدة" : "Duration";

  const audioType = sound.file.toLowerCase().endsWith(".mp3")
    ? "audio/mpeg"
    : "audio/wav";

  const filePath = encodeURIComponent(sound.file);

  return `
    <article class="effect-card" data-effect-id="${sound.id}">
      <div class="effect-card-top">
        <span class="effect-category-icon">${icon}</span>
        <span class="effect-category">${category}</span>
      </div>

      <h3 class="effect-title">${title}</h3>
      <p class="effect-description">${description}</p>

      <div class="effect-tags">${tags}</div>

      <audio class="effect-audio" preload="metadata">
        <source src="${filePath}" type="${audioType}">
      </audio>

      <div class="audio-player">
        <button
          class="audio-play"
          type="button"
          aria-label="${playLabel}"
          title="${playLabel}">
          <span class="play-symbol">▶</span>
        </button>

        <div class="audio-details">
          <div class="audio-progress-wrap">
            <input
              class="audio-progress"
              type="range"
              min="0"
              max="100"
              value="0"
              step="0.1"
              aria-label="${currentLanguage === "ar" ? "تقدم الصوت" : "Audio progress"}">
          </div>

          <div class="audio-time">
            <span class="current-time">0:00</span>
            <span class="duration">${durationLabel}: --:--</span>
          </div>
        </div>

        <a
          class="audio-play download-button"
          href="${filePath}"
          download="${escapeHTML(sound.file)}"
          aria-label="${downloadLabel}"
          title="${downloadLabel}">
          <span class="download-symbol">⬇</span>
        </a>
      </div>

      <div class="audio-status">
        <span class="status-dot"></span>
        <span>${currentLanguage === "ar" ? "مؤثر صوتي" : "Sound effect"}</span>
      </div>
    </article>
  `;
}

function setupAudioPlayers() {
  const cards = effectsGrid.querySelectorAll(".effect-card");

  cards.forEach(card => {
    const audio = card.querySelector(".effect-audio");
    const playButton = card.querySelector(".audio-play:not(.download-button)");
    const playSymbol = card.querySelector(".play-symbol");
    const progress = card.querySelector(".audio-progress");
    const currentTime = card.querySelector(".current-time");
    const duration = card.querySelector(".duration");

    const updatePlayButton = isPlaying => {
      playSymbol.textContent = isPlaying ? "Ⅱ" : "▶";

      const label = isPlaying
        ? (currentLanguage === "ar" ? "إيقاف الصوت" : "Pause sound")
        : (currentLanguage === "ar" ? "تشغيل الصوت" : "Play sound");

      playButton.setAttribute("aria-label", label);
      playButton.title = label;
      card.classList.toggle("is-playing", isPlaying);
    };

    audio.addEventListener("loadedmetadata", () => {
      duration.textContent = formatTime(audio.duration);
    });

    audio.addEventListener("timeupdate", () => {
      currentTime.textContent = formatTime(audio.currentTime);

      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        progress.value = (audio.currentTime / audio.duration) * 100;
      }
    });

    audio.addEventListener("play", () => {
      document.querySelectorAll(".effect-audio").forEach(otherAudio => {
        if (otherAudio !== audio) otherAudio.pause();
      });

      document.querySelectorAll(".effect-card").forEach(otherCard => {
        if (otherCard !== card) {
          otherCard.classList.remove("is-playing");

          const otherButton = otherCard.querySelector(".audio-play:not(.download-button)");
          const otherSymbol = otherCard.querySelector(".play-symbol");

          if (otherButton && otherSymbol) {
            otherSymbol.textContent = "▶";
            otherButton.setAttribute(
              "aria-label",
              currentLanguage === "ar" ? "تشغيل الصوت" : "Play sound"
            );
          }
        }
      });

      updatePlayButton(true);
    });

    audio.addEventListener("pause", () => {
      updatePlayButton(false);
    });

    audio.addEventListener("ended", () => {
      progress.value = 0;
      currentTime.textContent = "0:00";
      updatePlayButton(false);
    });

    audio.addEventListener("error", () => {
      console.error("Audio loading error:", audio.currentSrc);
      playButton.disabled = true;
      playButton.title =
        currentLanguage === "ar" ? "تعذر تحميل الصوت" : "Unable to load audio";
      playButton.classList.add("audio-error");
    });

    playButton.addEventListener("click", async () => {
      if (audio.paused) {
        try {
          await audio.play();
        } catch (error) {
          console.error("Audio playback failed:", error);
        }
      } else {
        audio.pause();
      }
    });

    progress.addEventListener("input", () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime = (Number(progress.value) / 100) * audio.duration;
      }
    });
  });
}

function renderEffects() {
  const query = normalizeText(searchInput.value);

  const filteredSounds = sounds.filter(sound => {
    const matchesCategory =
      currentCategory === "all" || sound.category === currentCategory;

    const searchableText = normalizeText([
      sound.title.ar,
      sound.title.en,
      sound.description.ar,
      sound.description.en,
      ...sound.tags.ar,
      ...sound.tags.en,
      sound.file
    ].join(" "));

    const matchesSearch = !query || searchableText.includes(query);

    return matchesCategory && matchesSearch;
  });

  effectsCount.textContent =
    currentLanguage === "ar"
      ? `${filteredSounds.length} مؤثر`
      : `${filteredSounds.length} sounds`;

  if (filteredSounds.length === 0) {
    effectsGrid.innerHTML = "";
    showEmptyState();
    return;
  }

  emptyState.hidden = true;

  effectsGrid.innerHTML = filteredSounds
    .map(createSoundCard)
    .join("");

  setupAudioPlayers();
}

applyLanguage();
