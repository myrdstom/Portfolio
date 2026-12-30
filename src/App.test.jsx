import { render, fireEvent, within } from "@testing-library/react"
import App from "./App"
import employers from "./data/employers"
import featuredProjects from "./data/featuredProjects"
import additionalProjects from "./data/additionalProjects"

test("every navigation link points at a section on the page", () => {
  const { getByRole, container } = render(<App />)
  const links = within(getByRole("navigation")).getAllByRole("link")

  expect(links.length).toBeGreaterThan(0)
  links.forEach((link) => {
    expect(container.querySelector(link.getAttribute("href"))).not.toBeNull()
  })
})

test("shows the most recent role first", () => {
  const { getByTestId } = render(<App />)

  expect(getByTestId("role-details")).toHaveTextContent(employers[0].employer)
})

test("choosing an employer on the chart shows that role", () => {
  const { getByRole, getByTestId } = render(<App />)
  const andela = employers.find(({ employer }) => employer === "Andela")
  const button = getByRole("button", { name: /andela/i })

  fireEvent.click(button)

  expect(button).toHaveAttribute("aria-pressed", "true")
  expect(getByTestId("role-details")).toHaveTextContent(andela.workDone[0])
  expect(getByTestId("role-details")).toHaveTextContent("Nov 2018 to Sep 2019")
})

const findProject = ({ getByText }, { projectName }) =>
  within(getByText(projectName).closest("article"))

test("links to the code of every project that shares it", () => {
  const page = render(<App />)

  ;[...featuredProjects, ...additionalProjects]
    .filter(({ githubLink }) => githubLink)
    .forEach((project) => {
      const link = findProject(page, project).getByText("View code")
      expect(link.closest("a")).toHaveAttribute("href", project.githubLink)
    })
})

test("features Siftara first, then $entesol, then OctoProfile", () => {
  const { container } = render(<App />)
  const names = [...container.querySelectorAll(".featured-project h3")]

  expect(names.map(({ textContent }) => textContent)).toEqual([
    "Siftara",
    "$entesol",
    "OctoProfile",
  ])
})

test("shows a screenshot for every featured project", () => {
  const page = render(<App />)

  featuredProjects.forEach((project) => {
    const image = findProject(page, project).getByRole("img")
    expect(image).toHaveAttribute("src")
  })
})

test("explains that Siftara keeps messages private and will grow", () => {
  const page = render(<App />)
  const siftara = findProject(page, { projectName: "Siftara" })
  const description = siftara.getByText(/WhatsApp/)

  expect(description).toHaveTextContent(/privacy/i)
  expect(description).toHaveTextContent(/on your own computer/)
  expect(description).toHaveTextContent(/Sunbird AI/)
  expect(description).toHaveTextContent(/beyond WhatsApp/)
})

test("presents Siftara without links, as its code is private", () => {
  const page = render(<App />)
  const siftara = findProject(page, { projectName: "Siftara" })

  expect(siftara.getByText(/WhatsApp/)).toBeInTheDocument()
  expect(siftara.queryAllByRole("link")).toHaveLength(0)
})

test("offers email, LinkedIn, GitHub and the résumé as ways to get in touch", () => {
  const { container } = render(<App />)
  const contact = within(container.querySelector("#Contact"))

  expect(contact.getByText("Email me").closest("a").href).toMatch(/^mailto:/)
  ;["LinkedIn", "GitHub", "Download résumé"].forEach((label) => {
    expect(contact.getByText(label).closest("a")).toHaveAttribute("href")
  })
})
