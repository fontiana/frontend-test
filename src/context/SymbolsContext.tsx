import { createContext, useContext, useMemo, useState, useEffect } from "react"

type SymbolsCtx = {
  watchlist: string[]
  add: (s: string) => void
  remove: (s: string) => void
  clear: () => void
}

const Ctx = createContext<SymbolsCtx | null>(null)
const STORAGE_KEY = "watchlist"

function loadInitial(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as string[]) : []
  } catch {
    return []
  }
}

export function SymbolsProvider({ children }: { children: React.ReactNode }) {
  const [watchlist, setWatchlist] = useState<string[]>(loadInitial)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(watchlist))
    } catch {}
  }, [watchlist])

  const value = useMemo(
    () => ({
      watchlist,
      add: (s: string) =>
        setWatchlist((prev) => {
          const sym = s.toLowerCase().trim()
          return prev.includes(sym) ? prev : [...prev, sym]
        }),
      remove: (s: string) =>
        setWatchlist((prev) =>
          prev.filter((x) => x !== s.toLowerCase().trim())
        ),
      clear: () => setWatchlist([]),
    }),
    [watchlist]
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useSymbols() {
  const ctx = useContext(Ctx)
  if (!ctx)
    throw new Error("useSymbols must be used inside <SymbolsProvider>")
  return ctx
}
