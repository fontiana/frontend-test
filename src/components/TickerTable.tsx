import { useTicker } from "../context/TickerContext"

const tbl = "w-full text-sm border-separate border-spacing-0"
const thead = "bg-gray-100 dark:bg-gray-800"
const th = "px-3 py-2 text-left font-semibold text-black dark:text-gray-100"
const tbody = "bg-white dark:bg-gray-900"
const trBody = "border-t border-gray-200 dark:border-gray-700"
const td = "px-3 py-2 text-black dark:text-gray-200"

export default function TickerTable() {
  const data = useTicker()
  const rows = Object.entries(data)

  return (
    <div className="overflow-x-auto border rounded-xl border-gray-200 dark:border-gray-700">
      <table className={tbl}>
        <thead className={thead}>
          <tr>
            <th className={th}>Symbol</th>
            <th className={th}>Lastest</th>
            <th className={th}>Bid</th>
            <th className={th}>Ask</th>
            <th className={th}>% 24h</th>
            <th className={th}>Updated</th>
          </tr>
        </thead>

        <tbody className={tbody}>
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={6}
                className="px-3 py-4 text-center text-black dark:text-gray-300"
              >
                Add symbols to your watchlist to start receiving prices
              </td>
            </tr>
          ) : (
            rows.map(([sym, t]) => (
              <tr key={sym} className={trBody}>
                <td className={`${td} font-mono`}>{sym}</td>
                <td className={td}>{t.c}</td>
                <td className={td}>{t.b}</td>
                <td className={td}>{t.a}</td>
                <td
                  className={`${td} ${
                    Number(t.P) >= 0
                      ? "text-emerald-700 dark:text-emerald-300"
                      : "text-rose-700 dark:text-rose-300"
                  }`}
                >
                  {t.P}%
                </td>
                <td className={`${td} text-gray-700 dark:text-gray-400`}>
                  {new Date(t.E).toLocaleTimeString()}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
