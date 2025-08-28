import { useEffect, useRef, useState } from "react"
import type { CombinedStreamMsg, Ticker24hr } from "../types/binance"

export function useBinanceTicker(symbols: string[]) {
  const [data, setData] = useState<Record<string, Ticker24hr>>({})
  const wsRef = useRef<WebSocket | null>(null)

  const streams = symbols.map((s) => `${s.toLowerCase()}@ticker`).join("/")
  const url = symbols.length
    ? `wss://data-stream.binance.com/stream?streams=${streams}`
    : null

  useEffect(() => {
    if (!url) {
      setData({})
      wsRef.current?.close()
      wsRef.current = null
      return
    }

    let alive = true
    let retries = 0

    const connect = () => {
      const ws = new WebSocket(url)
      wsRef.current = ws

      ws.onopen = () => {
        retries = 0
      }

      ws.onmessage = (evt) => {
        if (!alive) return
        try {
          const parsed = JSON.parse(evt.data) as CombinedStreamMsg
          const payload: Ticker24hr = "data" in parsed ? parsed.data : parsed
          const sym = payload.s.toLowerCase()
          setData((prev) => ({ ...prev, [sym]: payload }))
        } catch {}
      }

      ws.onerror = () => {
        ws.close()
      }

      ws.onclose = () => {
        if (!alive) return
        const delay = Math.min(16000, 1000 * 2 ** retries++)
        setTimeout(connect, delay)
      }
    }

    connect()

    return () => {
      alive = false
      wsRef.current?.close()
      wsRef.current = null
    }
  }, [url])

  return data
}
