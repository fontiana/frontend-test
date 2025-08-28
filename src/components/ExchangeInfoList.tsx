import { useEffect, useMemo, useState } from "react"
import { fetchExchangeInfo } from "../api/binance"
import type { ExchangeInfo } from "../types/binance"
import { useSymbols } from "../context/SymbolsContext"

const tbl = "w-full text-sm border-separate border-spacing-0"
const thead = "bg-gray-100 dark:bg-gray-800"
const th = "px-3 py-2 text-left font-semibold text-black dark:text-gray-100"
const tbody = "bg-white dark:bg-gray-900"
const trBody = "border-t border-gray-200 dark:border-gray-700"
const td = "px-3 py-2 text-black dark:text-gray-200"

export default function ExchangeInfoList() {
  const [query, setQuery] = useState("")
  const [loading, setLoading] = useState(true)
  const [symbols, setSymbols] = useState<ExchangeInfo["symbols"]>([])
  const [error, setError] = useState<string | null>(null)

  const { add, watchlist } = useSymbols()

  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  useEffect(() => {
    fetchExchangeInfo()
      .then((info) => setSymbols(info.symbols))
      .catch(() => setError("Unable to load symbols"))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    setPage(1)
  }, [query, pageSize])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return symbols
    return symbols.filter(
      (s) =>
        s.symbol.toLowerCase().includes(q) ||
        s.baseAsset.toLowerCase().includes(q) ||
        s.quoteAsset.toLowerCase().includes(q)
    )
  }, [query, symbols])

  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const current = Math.min(page, totalPages)
  const start = (current - 1) * pageSize
  const pageItems = filtered.slice(start, start + pageSize)

  if (loading) return <div className="p-4 animate-pulse">Loading…</div>
  if (error)
    return <div className="p-4 text-rose-600 dark:text-rose-400">{error}</div>

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <input
          placeholder="Search (ex.: eth, btc, usdt…)"
          className="w-full border rounded-xl p-2 placeholder-gray-400 focus:outline-none focus:ring-1
                     border-gray-300 bg-white text-black focus:ring-gray-400
                     dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:focus:ring-gray-500"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <span className="text-xs whitespace-nowrap">
          {total}/{total}
        </span>
      </div>

      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <span>
            Page {current} of {totalPages}
          </span>
          <span>
            • {start + 1} – {Math.min(start + pageSize, total)} of {total}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <label>Items per page</label>
          <select
            className="border rounded-lg p-1 border-gray-300 bg-white text-black
                       dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
          <div className="flex items-center gap-2 ml-2">
            <button
              className="px-2 py-1 border rounded-lg disabled:opacity-50
                         border-gray-300 bg-white text-black hover:bg-gray-50
                         dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700"
              onClick={() => setPage(1)}
              disabled={current === 1}
            >
              «
            </button>
            <button
              className="px-2 py-1 border rounded-lg disabled:opacity-50
                         border-gray-300 bg-white text-black hover:bg-gray-50
                         dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={current === 1}
            >
              Previous
            </button>
            <button
              className="px-2 py-1 border rounded-lg disabled:opacity-50
                         border-gray-300 bg-white text-black hover:bg-gray-50
                         dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={current === totalPages}
            >
              Next
            </button>
            <button
              className="px-2 py-1 border rounded-lg disabled:opacity-50
                         border-gray-300 bg-white text-black hover:bg-gray-50
                         dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700"
              onClick={() => setPage(totalPages)}
              disabled={current === totalPages}
            >
              »
            </button>
          </div>
        </div>
      </div>

      <div className="border rounded-xl overflow-hidden border-gray-200 dark:border-gray-700">
        <table className={tbl}>
          <thead className={thead}>
            <tr>
              <th className={th}>Symbol</th>
              <th className={th}>Base</th>
              <th className={th}>Quote</th>
              <th className={th}>Status</th>
              <th className={`${th} w-28`}>Action</th>
            </tr>
          </thead>

          <tbody className={tbody}>
            {pageItems.map((s) => {
              const sym = s.symbol
              const inList = watchlist.includes(sym)
              return (
                <tr key={s.symbol} className={trBody}>
                  <td className={`${td} font-mono`}>{sym}</td>
                  <td className={td}>{s.baseAsset}</td>
                  <td className={td}>{s.quoteAsset}</td>
                  <td className="px-3 py-2">
                    <span
                      className={`px-2 py-0.5 rounded text-xs ${
                        s.status === "TRADING"
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                          : "bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300"
                      }`}
                    >
                      {s.status}
                    </span>
                  </td>
                  <td className={td}>
                    <button
                      disabled={inList}
                      onClick={() => add(sym)}
                      className={`px-3 py-1 rounded-lg text-xs transition ${
                        inList
                          ? "opacity-50 cursor-not-allowed bg-gray-200 text-gray-600 dark:bg-gray-700 dark:text-gray-300"
                          : "bg-gray-900 text-white hover:bg-black dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-white"
                      }`}
                    >
                      {inList ? "Added" : "Add"}
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
