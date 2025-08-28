import { useSymbols } from "../context/SymbolsContext"

export default function Watchlist() {
  const { watchlist, remove, clear } = useSymbols()

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Watchlist</h3>
        {watchlist.length > 0 && (
          <button onClick={clear} className="btn-ghost">
            Clear
          </button>
        )}
      </div>

      {watchlist.length === 0 ? (
        <p className="text-sm">Add symbols to track in real time</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {watchlist.map((s) => (
            <span key={s} className="chip">
              <span className="font-mono">{s}</span>
              <button className="ml-2" onClick={() => remove(s)}>
                ✕
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
