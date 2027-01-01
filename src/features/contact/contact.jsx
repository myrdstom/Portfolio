import { email, github, linkedin } from "./contactLinks"
import ExternalLink from "../../components/externalLink"

const Contact = () => (
  <section className="contact" id="Contact">
    <h2>Let's get in touch</h2>
    <p>
      I'm open to engineering roles, technical consulting and collaborations. If
      you're working on something interesting, I'd love to hear from you.
    </p>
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
        <a href="/Resume.pdf" download="Paul-Kayongo-Resume.pdf">
          Download résumé
        </a>
      </li>
    </ul>
  </section>
)

export default Contact
