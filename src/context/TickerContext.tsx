import { createContext, useContext } from "react"
import { useSymbols } from "./SymbolsContext"
import { useBinanceTicker } from "../hooks/useBinanceTicker"
import type { Ticker24hr } from "../types/binance"

type TickerCtx = Record<string, Ticker24hr>
const Ctx = createContext<TickerCtx>({})

export function TickerProvider({ children }: { children: React.ReactNode }) {
  const { watchlist } = useSymbols()
  const data = useBinanceTicker(watchlist)
  return <Ctx.Provider value={data}>{children}</Ctx.Provider>
}

export const useTicker = () => useContext(Ctx)
