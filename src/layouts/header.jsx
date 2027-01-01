import ClassicSiteLink from "../components/classicSiteLink"
import ThemeToggle from "../components/themeToggle/themeToggle"

const sections = ["Experience", "About", "Projects", "Contact"]

const Header = () => (
  <header className="site-header">
    <div className="site-header__inner">
      <a className="site-header__name" href="#Summary">
        Paul Kayongo
      </a>
      <div className="site-header__controls">
        <nav>
          <ul className="site-nav">
            {sections.map((section) => (
              <li key={section}>
                <a href={`#${section}`}>{section}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="site-header__icons">
          <ClassicSiteLink />
          <ThemeToggle />
        </div>
      </div>
    </div>
  </header>
)

export default Header
