const button = document.querySelector("button");
function setLanguage(language) {
  document.documentElement.lang = language;
  button.textContent = language === "en" ? "简体中文" : "English";
  document.querySelectorAll("nav a").forEach(link => {
    const url = new URL(link.getAttribute("href"), location.href);
    url.searchParams.set("lang", language);
    link.href = url.href;
  });
}
const choice = new URL(location.href).searchParams.get("lang");
setLanguage(["en","zh-Hans"].includes(choice) ? choice : navigator.language.startsWith("zh") ? "zh-Hans" : "en");
button.addEventListener("click", () => {
  const language = document.documentElement.lang === "en" ? "zh-Hans" : "en";
  const url = new URL(location.href);
  url.searchParams.set("lang", language);
  history.replaceState(null,"",url);
  setLanguage(language);
});
