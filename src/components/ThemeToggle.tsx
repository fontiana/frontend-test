import { useEffect, useState } from "react"

export default function ThemeToggle() {
  const getIsDark = () => document.documentElement.classList.contains("dark")
  const [isDark, setIsDark] = useState(getIsDark)

  useEffect(() => {
    const ls = localStorage.getItem("theme")
    if (ls === "dark" || ls === "light") {
      const wantDark = ls === "dark"
      document.documentElement.classList.toggle("dark", wantDark)
      setIsDark(wantDark)
    }
  }, [])

  function toggle() {
    const nowDark = document.documentElement.classList.contains("dark")
    const nextDark = !nowDark
    document.documentElement.classList.toggle("dark", nextDark)
    localStorage.setItem("theme", nextDark ? "dark" : "light")
    setIsDark(nextDark)
  }

  return (
    <button
      onClick={toggle}
      title={isDark ? "Theme: Dark" : "Theme: Light"}
      className="w-10 h-10 rounded-lg grid place-items-center btn"
    >
      {isDark ? "🌙" : "☀️"}
    </button>
  )
}
