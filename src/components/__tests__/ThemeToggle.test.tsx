import { describe, it, expect, beforeEach } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import ThemeToggle from "../ThemeToggle"

describe("ThemeToggle", () => {
  beforeEach(() => {
    document.documentElement.classList.remove("dark")
    localStorage.clear()
  })

  it("respects localStorage when starting (dark)", () => {
    localStorage.setItem("theme", "dark")
    render(<ThemeToggle />)
    expect(document.documentElement.classList.contains("dark")).toBe(true)
    expect(screen.getByRole("button")).toHaveTextContent("🌙")
  })

  it("toggle dark class and persist localStorage", () => {
    render(<ThemeToggle />)
    const btn = screen.getByRole("button")

    fireEvent.click(btn)
    expect(document.documentElement.classList.contains("dark")).toBe(true)
    expect(localStorage.getItem("theme")).toBe("dark")
    expect(btn).toHaveTextContent("🌙")

    fireEvent.click(btn)
    expect(document.documentElement.classList.contains("dark")).toBe(false)
    expect(localStorage.getItem("theme")).toBe("light")
    expect(btn).toHaveTextContent("☀️")
  })
})
