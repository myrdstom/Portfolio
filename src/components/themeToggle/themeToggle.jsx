import { useState } from "react"
import { getTheme, setTheme } from "../../styles/theme/theme"

const SunIcon = () => (
  <>
    <circle cx="12" cy="12" r="4.5" />
    <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </>
)

const MoonIcon = () => (
  <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
)

const ThemeToggle = () => {
  const [theme, setCurrentTheme] = useState(getTheme)
  const isDark = theme === "dark"

  const toggle = () => {
    const nextTheme = isDark ? "light" : "dark"
    setTheme(nextTheme)
    setCurrentTheme(nextTheme)
  }

  return (
    <button
      type="button"
      className="icon-button"
      aria-label="Dark mode"
      aria-pressed={isDark}
      onClick={toggle}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {isDark ? <SunIcon /> : <MoonIcon />}
      </svg>
    </button>
  )
}

export default ThemeToggle
