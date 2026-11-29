const languagePreference = "mingji-ge-homepage-language";
const languageSwitch = document.querySelector(".language-switch");
const languageButtons = languageSwitch.querySelectorAll("[data-language]");
const secondaryName = document.querySelector(".name-secondary");
const pageTitle = document.title;

const translations = [...document.querySelectorAll("[data-zh], [data-zh-label], [data-zh-alt]")].map((element) => ({
  element,
  englishText: element.textContent,
  englishLabel: element.getAttribute("aria-label"),
  englishAlt: element.getAttribute("alt"),
}));

function setLanguage(language) {
  const chinese = language === "zh-CN";
  document.documentElement.lang = language;
  document.title = chinese ? "葛铭吉 | 学术主页" : pageTitle;
  secondaryName.lang = chinese ? "en" : "zh-CN";

  for (const { element, englishText, englishLabel, englishAlt } of translations) {
    if (element.dataset.zh !== undefined) {
      element.textContent = chinese ? element.dataset.zh : englishText;
    }
    if (element.dataset.zhLabel !== undefined) {
      element.setAttribute("aria-label", chinese ? element.dataset.zhLabel : englishLabel);
    }
    if (element.dataset.zhAlt !== undefined) {
      element.alt = chinese ? element.dataset.zhAlt : englishAlt;
    }
  }

  for (const button of languageButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  }
}

let preferredLanguage;
try {
  preferredLanguage = localStorage.getItem(languagePreference);
} catch {
  // Language selection still works when the browser blocks local storage.
}
setLanguage(preferredLanguage === "zh-CN" ? "zh-CN" : "en");
languageSwitch.hidden = false;

for (const button of languageButtons) {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.language);
    updateNavigation();

    try {
      localStorage.setItem(languagePreference, button.dataset.language);
    } catch {
      // The selection can still be used for this page visit.
    }
  });
}

const header = document.querySelector(".site-header");
const navigationItems = [...document.querySelectorAll(".main-nav a")].map((link) => ({
  link,
  section: document.querySelector(link.hash),
}));

function updateNavigation() {
  const marker = header.offsetHeight + 32;
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  // A tall viewport can reach the bottom before the requested section reaches the header.
  const bottomTarget = atBottom && navigationItems.find(({ link, section }) =>
    link.hash === window.location.hash && section.getBoundingClientRect().top > marker);
  const lastItem = atBottom && window.scrollY > 0 ? navigationItems.at(-1) : null;
  const visibleItem = navigationItems.findLast(({ section }) => section.getBoundingClientRect().top <= marker);
  const currentItem = bottomTarget || lastItem || visibleItem || navigationItems[0];

  for (const item of navigationItems) {
    if (item === currentItem) {
      item.link.setAttribute("aria-current", "location");
    } else {
      item.link.removeAttribute("aria-current");
    }
  }
}

window.addEventListener("scroll", updateNavigation, { passive: true });
window.addEventListener("resize", updateNavigation);
window.addEventListener("hashchange", updateNavigation);
window.addEventListener("pageshow", updateNavigation);
updateNavigation();
