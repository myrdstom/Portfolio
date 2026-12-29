// The first theme is chosen by a script in public/index.html, before the page
// is painted, so visitors never see a flash of the wrong one.
const STORAGE_KEY = "theme"

export const getTheme = () =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light"

export const setTheme = (theme) => {
  document.documentElement.dataset.theme = theme
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch (error) {
    // Storage can be blocked; the theme then lasts until the page is closed.
  }
}
