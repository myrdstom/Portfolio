import React from "react"
import { render, fireEvent } from "@testing-library/react"
import ThemeToggle from "./themeToggle"

const root = document.documentElement

beforeEach(() => {
  localStorage.clear()
  delete root.dataset.theme
})

afterEach(() => jest.restoreAllMocks())

test("starts from the theme already applied to the page", () => {
  root.dataset.theme = "dark"
  const { getByRole } = render(<ThemeToggle />)

  expect(getByRole("button")).toHaveAttribute("aria-pressed", "true")
})

test("switches the page between light and dark and remembers the choice", () => {
  const { getByRole } = render(<ThemeToggle />)
  const button = getByRole("button", { name: "Dark mode" })

  fireEvent.click(button)
  expect(root.dataset.theme).toBe("dark")
  expect(localStorage.getItem("theme")).toBe("dark")
  expect(button).toHaveAttribute("aria-pressed", "true")

  fireEvent.click(button)
  expect(root.dataset.theme).toBe("light")
  expect(localStorage.getItem("theme")).toBe("light")
})

test("does not save a choice the visitor has not made", () => {
  render(<ThemeToggle />)

  expect(localStorage.getItem("theme")).toBeNull()
})

test("still switches when the browser blocks storage", () => {
  jest.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new Error("blocked")
  })
  const { getByRole } = render(<ThemeToggle />)

  fireEvent.click(getByRole("button"))

  expect(root.dataset.theme).toBe("dark")
})
