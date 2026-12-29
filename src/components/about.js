import React from "react"
import portrait from "../assets/images/portrait.jpg"
import { technologies } from "../data/technologyStacks"
import TagList from "./tagList"

const AboutPage = () => (
  <section className="about" id="About">
    <img
      src={portrait}
      alt="Paul Kayongo, arms folded, wearing glasses and a white shirt"
      width="897"
      height="900"
    />
    <div>
      <h2>About me</h2>
      <p>
        I'm an engineer based in Kampala, Uganda. I enjoy turning complex
        problems into simple, beautiful, intuitive and performant experiences.
      </p>
      <p>Here are a few technologies I've been working with recently.</p>
      <TagList label="Technologies" items={technologies} />
    </div>
  </section>
)

export default AboutPage
