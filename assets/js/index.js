var rootElement = document.documentElement;

var selectElement = function (selector) {
  return document.querySelector(selector);
};

var selectAllElements = function (selector) {
  return Array.from(document.querySelectorAll(selector));
};

var navigationLinks = selectAllElements('.nav-links a[href^="#"]');

function updateActiveLink() {
  var currentSection = null;

  if (navigationLinks.length > 0) {
    currentSection = navigationLinks[0].getAttribute("href");
  }

  navigationLinks.forEach(function (link) {
    var section = selectElement(link.getAttribute("href"));

    if (section && section.getBoundingClientRect().top <= 150) {
      currentSection = link.getAttribute("href");
    }
  });

  if (window.innerHeight + window.scrollY >= rootElement.scrollHeight - 5) {
    if (navigationLinks.length > 0) {
      currentSection =
        navigationLinks[navigationLinks.length - 1].getAttribute("href");
    }
  }

  navigationLinks.forEach(function (link) {
    var isActive = link.getAttribute("href") === currentSection;

    link.classList.toggle("active", isActive);
    link.classList.toggle("text-primary", isActive);
    link.classList.toggle("text-slate-600", !isActive);
    link.classList.toggle("dark:text-slate-300", !isActive);
  });
}

var themeToggleButton = selectElement("#theme-toggle-button");

function setTheme(theme) {
  rootElement.classList.toggle("dark", theme === "dark");
}

var savedTheme = localStorage.getItem("theme") || "dark";

setTheme(savedTheme);

themeToggleButton.addEventListener("click", function () {
  var selectedTheme;

  if (rootElement.classList.contains("dark")) {
    selectedTheme = "light";
  } else {
    selectedTheme = "dark";
  }

  setTheme(selectedTheme);

  localStorage.setItem("theme", selectedTheme);
});

var portfolioFilterButtons = selectAllElements(".portfolio-filter");
var portfolioCards = selectAllElements(".portfolio-item");

var activeButtonClasses = [
  "active",
  "bg-linear-to-r",
  "from-primary",
  "to-secondary",
  "text-white",
];

var inactiveButtonClasses = [
  "bg-white",
  "dark:bg-slate-800",
  "text-slate-600",
  "dark:text-slate-300",
  "border",
  "border-slate-300",
  "dark:border-slate-700",
];

portfolioFilterButtons.forEach(function (filterButton) {
  filterButton.addEventListener("click", function () {
    portfolioFilterButtons.forEach(function (button) {
      var isActive = button === filterButton;

      activeButtonClasses.forEach(function (className) {
        button.classList.toggle(className, isActive);
      });

      inactiveButtonClasses.forEach(function (className) {
        button.classList.toggle(className, !isActive);
      });
    });

    var selectedCategory = filterButton.dataset.filter;

    portfolioCards.forEach(function (card) {
      var shouldShow =
        selectedCategory === "all" ||
        card.dataset.category === selectedCategory;

      if (shouldShow) {
        card.style.display = "";
      } else {
        card.style.display = "none";
      }
    });
  });
});

var carouselTrack = selectElement("#testimonials-carousel");
var testimonialCards = selectAllElements(".testimonial-card");
var carouselIndicators = selectAllElements(".carousel-indicator");

var currentSlide = 0;

function getCardsPerView() {
  if (window.innerWidth >= 1024) {
    return 3;
  }

  if (window.innerWidth >= 640) {
    return 2;
  }

  return 1;
}

function goToSlide(slideIndex) {
  if (!carouselTrack || testimonialCards.length === 0) {
    return;
  }

  var maximumSlide = testimonialCards.length - getCardsPerView();

  if (slideIndex > maximumSlide) {
    slideIndex = 0;
  }

  if (slideIndex < 0) {
    slideIndex = maximumSlide;
  }

  currentSlide = slideIndex;

  carouselTrack.style.transform =
    "translateX(" + currentSlide * testimonialCards[0].offsetWidth + "px)";

  carouselIndicators.forEach(function (indicator, index) {
    var isActive = index === currentSlide;

    if (index <= maximumSlide) {
      indicator.style.display = "";
    } else {
      indicator.style.display = "none";
    }

    indicator.classList.toggle("bg-accent", isActive);
    indicator.classList.toggle("bg-slate-400", !isActive);
    indicator.classList.toggle("dark:bg-slate-600", !isActive);
  });
}

var nextSlideButton = selectElement("#next-testimonial");

if (nextSlideButton) {
  nextSlideButton.addEventListener("click", function () {
    goToSlide(currentSlide + 1);
  });
}

var previousSlideButton = selectElement("#prev-testimonial");

if (previousSlideButton) {
  previousSlideButton.addEventListener("click", function () {
    goToSlide(currentSlide - 1);
  });
}

carouselIndicators.forEach(function (indicator) {
  indicator.addEventListener("click", function () {
    goToSlide(Number(indicator.dataset.index));
  });
});

window.addEventListener("resize", function () {
  goToSlide(
    Math.min(currentSlide, testimonialCards.length - getCardsPerView()),
  );
});

var settingsToggleButton = selectElement("#settings-toggle");
var settingsSidebar = selectElement("#settings-sidebar");
var themeColorsContainer = selectElement("#theme-colors-grid");
var fontSelectionButtons = selectAllElements(".font-option");

var availableThemes = [
  { name: "بنفسجي", colors: ["#6366f1", "#8b5cf6", "#ec4899"] },
  { name: "أزرق", colors: ["#3b82f6", "#06b6d4", "#8b5cf6"] },
  { name: "أخضر", colors: ["#10b981", "#14b8a6", "#3b82f6"] },
  { name: "برتقالي", colors: ["#f97316", "#f59e0b", "#ef4444"] },
  { name: "أحمر", colors: ["#ef4444", "#f43f5e", "#f97316"] },
  { name: "وردي", colors: ["#ec4899", "#d946ef", "#8b5cf6"] },
  { name: "سماوي", colors: ["#0ea5e9", "#22d3ee", "#6366f1"] },
  { name: "ذهبي", colors: ["#eab308", "#f59e0b", "#f97316"] },
];

var themeColorVariables = [
  "--color-primary",
  "--color-secondary",
  "--color-accent",
];

function toggleSettingsSidebar(isOpen) {
  settingsSidebar.classList.toggle("translate-x-full", !isOpen);

  if (isOpen) {
    settingsToggleButton.style.right = "320px";
  } else {
    settingsToggleButton.style.right = "0";
  }
}

function updateActiveColor(selectedIndex) {
  Array.from(themeColorsContainer.children).forEach(
    function (colorButton, index) {
      if (index === selectedIndex) {
        colorButton.style.outline = "3px solid currentColor";
      } else {
        colorButton.style.outline = "none";
      }

      colorButton.style.outlineOffset = "3px";
    },
  );
}

function applyThemeColors(themeIndex) {
  availableThemes[themeIndex].colors.forEach(function (color, index) {
    rootElement.style.setProperty(themeColorVariables[index], color);
  });

  updateActiveColor(themeIndex);
}

availableThemes.forEach(function (theme, index) {
  var colorButton = document.createElement("button");

  colorButton.type = "button";
  colorButton.title = theme.name;

  colorButton.style.cssText =
    "width:3rem;height:3rem;border-radius:50%;" +
    "cursor:pointer;background:linear-gradient(135deg, " +
    theme.colors[0] +
    ", " +
    theme.colors[1] +
    ")";

  colorButton.addEventListener("click", function () {
    applyThemeColors(index);

    localStorage.setItem("color", index);
  });

  themeColorsContainer.appendChild(colorButton);
});

function applyFont(fontName) {
  document.body.classList.remove(
    "font-alexandria",
    "font-tajawal",
    "font-cairo",
  );

  document.body.classList.add("font-" + fontName);

  fontSelectionButtons.forEach(function (fontButton) {
    var isActive = fontButton.dataset.font === fontName;

    fontButton.classList.toggle("active", isActive);
  });
}

fontSelectionButtons.forEach(function (fontButton) {
  fontButton.addEventListener("click", function () {
    applyFont(fontButton.dataset.font);

    localStorage.setItem("font", fontButton.dataset.font);
  });
});

var savedFont = localStorage.getItem("font") || "tajawal";

applyFont(savedFont);

var savedColorIndex = localStorage.getItem("color");

if (savedColorIndex !== null && availableThemes[Number(savedColorIndex)]) {
  applyThemeColors(Number(savedColorIndex));
}

settingsToggleButton.addEventListener("click", function () {
  var isOpen = settingsSidebar.classList.contains("translate-x-full");

  toggleSettingsSidebar(isOpen);
});

var closeSettingsButton = selectElement("#close-settings");

closeSettingsButton.addEventListener("click", function () {
  toggleSettingsSidebar(false);
});

var resetSettingsButton = selectElement("#reset-settings");

resetSettingsButton.addEventListener("click", function () {
  localStorage.removeItem("color");
  localStorage.removeItem("font");

  themeColorVariables.forEach(function (variableName) {
    rootElement.style.removeProperty(variableName);
  });

  updateActiveColor(-1);

  applyFont("tajawal");
});

var scrollToTopButton = selectElement("#scroll-to-top");

function updateScrollToTopButton() {
  var shouldShow = window.scrollY > 400;

  scrollToTopButton.classList.toggle("opacity-0", !shouldShow);

  scrollToTopButton.classList.toggle("invisible", !shouldShow);
}

scrollToTopButton.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

var customSelectWrappers = selectAllElements(".custom-select-wrapper");

function closeCustomSelects(exceptWrapper) {
  customSelectWrappers.forEach(function (wrapper) {
    if (wrapper === exceptWrapper) {
      return;
    }

    wrapper.querySelector(".custom-options").classList.add("hidden");
  });
}

customSelectWrappers.forEach(function (wrapper) {
  var dropdownButton = wrapper.querySelector(".custom-select");
  var dropdownOptions = wrapper.querySelector(".custom-options");
  var selectedText = wrapper.querySelector(".selected-text");

  function toggleDropdown() {
    closeCustomSelects(wrapper);

    dropdownOptions.classList.toggle("hidden");
  }

  dropdownButton.addEventListener("click", function () {
    toggleDropdown();
  });

  dropdownOptions.querySelectorAll(".custom-option").forEach(function (option) {
    option.addEventListener("click", function () {
      selectedText.textContent = option.dataset.value;

      selectedText.classList.remove("text-slate-500", "dark:text-slate-400");

      closeCustomSelects();
    });
  });
});

document.addEventListener("click", function (event) {
  if (!event.target.closest(".custom-select-wrapper")) {
    closeCustomSelects();
  }

  if (!event.target.closest("#settings-sidebar, #settings-toggle")) {
    toggleSettingsSidebar(false);
  }
});

window.addEventListener("scroll", function () {
  updateActiveLink();

  updateScrollToTopButton();
});

updateActiveLink();

updateScrollToTopButton();

goToSlide(0);
