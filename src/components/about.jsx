import portrait from "../assets/images/portrait.jpg"
import { expertise } from "../data/technologyStacks"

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
        I'm a software engineer with a background in statistics. I've built
        products for healthcare, agriculture, e-commerce and enterprise
        software.
      </p>
      <p>
        I've worked with distributed teams across Africa, Europe and North
        America, in roles ranging from hands-on development to system
        architecture and technical leadership.
      </p>
      <p>
        My recent work focuses on applied AI, particularly agentic systems,
        retrieval-augmented generation and adding large language models to
        existing products.
      </p>
      <p>
        I enjoy understanding how people work, solving hard technical problems
        and taking products from first concept through to production.
      </p>
      <h3>Technical expertise</h3>
      <dl className="expertise">
        {expertise.map(({ area, technologies }) => (
          <div key={area}>
            <dt>{area}</dt>
            <dd>{technologies.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
)

export default AboutPage
