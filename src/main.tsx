import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App"
import "./index.css"

import { ThemeProvider } from "./context/ThemeContext"
import { SymbolsProvider } from "./context/SymbolsContext"
import { TickerProvider } from "./context/TickerContext"

ReactDOM.createRoot(document.getElementById("root")!).render(
  <ThemeProvider>
    <SymbolsProvider>
      <TickerProvider>
        <React.StrictMode>
          <App />
        </React.StrictMode>
      </TickerProvider>
    </SymbolsProvider>
  </ThemeProvider>
)
