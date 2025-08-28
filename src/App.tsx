import ThemeToggle from "./components/ThemeToggle"
import Watchlist from "./components/Watchlist"
import TickerTable from "./components/TickerTable"
import ExchangeInfoList from "./components/ExchangeInfoList"

export default function App() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Binance Ticker</h1>
        <ThemeToggle />
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <section className="space-y-6">
          <div>
            <div className="mt-3">
              <Watchlist />
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-3">Updates</h2>
            <TickerTable />
          </div>
        </section>

        <section className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold mb-3">Symbols</h2>
            <ExchangeInfoList />
          </div>
        </section>
      </div>
    </main>
  )
}
