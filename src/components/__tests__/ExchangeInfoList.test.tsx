import { describe, it, expect } from "vitest"
import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import ExchangeInfoList from "../ExchangeInfoList"
import { SymbolsProvider } from "../../context/SymbolsContext"

function renderWithProviders(ui: React.ReactElement) {
  return render(<SymbolsProvider>{ui}</SymbolsProvider>)
}

describe("ExchangeInfoList", () => {
  it("loads, renders table and filters by text", async () => {
    const user = userEvent.setup()
    renderWithProviders(<ExchangeInfoList />)

    const rowEth = await screen.findByText(/ethbtc/i)
    expect(rowEth).toBeInTheDocument()

    const table = rowEth.closest("table")
    expect(table).toBeInTheDocument()

    const rows = within(table as HTMLTableElement).getAllByRole("row")
    expect(rows.length).toBeGreaterThan(1)

    const search = screen.getByPlaceholderText(/search/i)
    await user.clear(search)
    await user.type(search, "bnb")

    expect(await screen.findByText(/bnbbtc/i)).toBeInTheDocument()
    expect(screen.queryByText(/ethbtc/i)).toBeNull()
    expect(screen.queryByText(/ltcbtc/i)).toBeNull()
  })
})
