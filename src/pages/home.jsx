import About from "../features/about/about"
import Contact from "../features/contact/contact"
import Experience from "../features/experience/experience"
import Summary from "../features/summary/summary"
import Work from "../features/work/work"

const HomePage = () => (
  <main>
    <div className="glow">
      <Summary />
      <Experience />
    </div>
    <About />
    <Work />
    <Contact />
  </main>
)

export default HomePage
