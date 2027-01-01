import { existsSync } from "node:fs"
import { render, fireEvent, within } from "@testing-library/react"
import App from "./App"
import employers from "./features/experience/employers"
import featuredProjects from "./features/work/featuredProjects"
import additionalProjects from "./features/work/additionalProjects"
import { expertise } from "./features/about/technologyStacks"

test("every navigation link points at a section on the page", () => {
  const { getByRole, container } = render(<App />)
  const links = within(getByRole("navigation")).getAllByRole("link")

  expect(links.length).toBeGreaterThan(0)
  links.forEach((link) => {
    expect(container.querySelector(link.getAttribute("href"))).not.toBeNull()
  })
})

test("offers the old version of the site from the header", () => {
  const { getByRole } = render(<App />)
  const link = within(getByRole("banner")).getByRole("link", {
    name: "See my old site",
  })

  expect(link).toHaveAttribute("href", "/classic/index.html")
  expect(existsSync("public/classic/index.html")).toBe(true)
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

test("links to the code of every project", () => {
  const page = render(<App />)

  ;[...featuredProjects, ...additionalProjects].forEach((project) => {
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
  expect(description).toHaveTextContent(/other messaging platforms/)
})

test("says what each project is under its name", () => {
  const page = render(<App />)

  ;[...featuredProjects, ...additionalProjects].forEach((project) => {
    expect(findProject(page, project).getByText(project.tagline)).toBeVisible()
  })
})

test("shows where each role was based", () => {
  const { getByRole, getByTestId } = render(<App />)

  employers.forEach(({ employer, location }) => {
    fireEvent.click(getByRole("button", { name: employer }))
    expect(getByTestId("role-details")).toHaveTextContent(location)
  })
})

test("lists technical expertise by area", () => {
  const { getByText } = render(<App />)

  expertise.forEach(({ area, technologies }) => {
    expect(getByText(area).nextElementSibling).toHaveTextContent(
      technologies.join(", ")
    )
  })
})

test("offers email, LinkedIn, GitHub and the résumé as ways to get in touch", () => {
  const { container } = render(<App />)
  const contact = within(container.querySelector("#Contact"))

  expect(contact.getByText("Email me").closest("a").href).toMatch(/^mailto:/)
  ;["LinkedIn", "GitHub", "Download résumé"].forEach((label) => {
    expect(contact.getByText(label).closest("a")).toHaveAttribute("href")
  })
})
