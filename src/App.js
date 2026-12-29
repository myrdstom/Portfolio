import React from "react"

import Header from "./components/header"
import SummaryPage from "./components/summary"
import AboutPage from "./components/about"
import WorkPage from "./components/work"
import ExperiencePage from "./components/experience"
import ContactPage from "./components/contact"
import Footer from "./components/footer"

function App() {
  return (
    <>
      <Header />
      <main>
        <div className="glow">
          <SummaryPage />
          <ExperiencePage />
        </div>
        <AboutPage />
        <WorkPage />
        <ContactPage />
      </main>
      <Footer />
    </>
  )
}

export default App
