import React from "react"
import { render } from "@testing-library/react"
import { ThemeProvider } from "../context/ThemeContext"
import { SymbolsProvider } from "../context/SymbolsContext"
import { TickerProvider } from "../context/TickerContext"

export function renderWithProviders(ui: React.ReactNode) {
  return render(
    <ThemeProvider>
      <SymbolsProvider>
        <TickerProvider>{ui}</TickerProvider>
      </SymbolsProvider>
    </ThemeProvider>
  )
}
