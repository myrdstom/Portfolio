import octoProfilePreview from "../assets/images/octoprofile-preview.jpg"
import sentesolPreview from "../assets/images/sentesol-preview.jpg"
import siftaraPreview from "../assets/images/siftara-preview.jpg"
import additionalProjects from "../data/additionalProjects"
import featuredProjects from "../data/featuredProjects"
import ExternalLink from "./externalLink"
import TagList from "./tagList"

const previews = {
  Siftara: siftaraPreview,
  OctoProfile: octoProfilePreview,
  $entesol: sentesolPreview,
}

const ProjectLinks = ({ project }) => {
  const links = [
    { label: "Open app", href: project.applicationLink },
    { label: "Watch demo", href: project.videoLink },
    { label: "View code", href: project.githubLink },
  ].filter(({ href }) => href)

  if (links.length === 0) return null

  return (
    <div className="project-links">
      {links.map(({ label, href }) => (
        <ExternalLink key={label} href={href}>
          {label}
          <span className="visually-hidden"> for {project.projectName}</span>
        </ExternalLink>
      ))}
    </div>
  )
}

const ProjectSummary = ({ project }) => (
  <div>
    <h3>{project.projectName}</h3>
    <p>{project.description}</p>
    <TagList
      label={`${project.projectName} technologies`}
      items={project.technologies}
    />
    <ProjectLinks project={project} />
  </div>
)

const WorkPage = () => (
  <section className="work" id="Work">
    <h2>Some things I've built</h2>
    {featuredProjects.map((project) => (
      <article key={project.id} className="featured-project">
        <img
          src={previews[project.projectName]}
          alt={`${project.projectName} screenshot`}
          loading="lazy"
        />
        <ProjectSummary project={project} />
      </article>
    ))}
    <div className="other-projects">
      {additionalProjects.map((project) => (
        <article key={project.id}>
          <ProjectSummary project={project} />
        </article>
      ))}
    </div>
  </section>
)

export default WorkPage
