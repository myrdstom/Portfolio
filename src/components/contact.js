import React from "react"
import Resume from "../assets/docs/Resume.pdf"
import { email, github, linkedin } from "../data/contactLinks"
import ExternalLink from "./externalLink"

const ContactPage = () => (
  <section className="contact" id="Contact">
    <h2>Get in touch</h2>
    <p>Have an opportunity you would love to discuss?</p>
    <a className="button" href={`mailto:${email}`}>
      Email me
    </a>
    <ul className="contact__links">
      <li>
        <ExternalLink href={linkedin}>LinkedIn</ExternalLink>
      </li>
      <li>
        <ExternalLink href={github}>GitHub</ExternalLink>
      </li>
      <li>
        <a href={Resume} download="Paul-Kayongo-Resume.pdf">
          Download résumé
        </a>
      </li>
    </ul>
  </section>
)

export default ContactPage
