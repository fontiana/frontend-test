import { createContext, useContext, useEffect, useMemo, useState } from "react"

type Theme = "light" | "dark"
type Ctx = { theme: Theme; toggle: () => void; setTheme: (t: Theme) => void }

const ThemeCtx = createContext<Ctx | null>(null)

function forceApplyTheme(t: Theme) {
  const root = document.documentElement
  const classes = root.className
    .split(/\s+/)
    .filter(Boolean)
    .filter((c) => c !== "dark")
  root.className = classes.join(" ")
  if (t === "dark")
    root.className = (root.className ? root.className + " " : "") + "dark"
  localStorage.setItem("theme", t)
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("theme")
    if (saved === "light" || saved === "dark") return saved
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches
    return prefersDark ? "dark" : "light"
  })

  useEffect(() => {
    forceApplyTheme(theme)
  }, [theme])

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)")
    const onChange = () => {
      const saved = localStorage.getItem("theme")
      if (!saved) setTheme(mq.matches ? "dark" : "light")
    }
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  const value = useMemo(
    () => ({
      theme,
      toggle: () => {
        const next = theme === "dark" ? "light" : "dark"
        forceApplyTheme(next)
        setTheme(next)
      },
      setTheme: (t: Theme) => {
        forceApplyTheme(t)
        setTheme(t)
      },
    }),
    [theme]
  )

  return <ThemeCtx.Provider value={value}>{children}</ThemeCtx.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeCtx)
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider")
  return ctx
}
