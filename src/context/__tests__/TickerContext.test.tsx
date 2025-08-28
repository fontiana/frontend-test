import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { render } from "@testing-library/react"
import { TickerProvider, useTicker } from "../TickerContext"
import { SymbolsProvider } from "../SymbolsContext"

class MockWebSocket {
  static last: MockWebSocket | null = null
  url: string
  readyState = 1
  onmessage: ((ev: MessageEvent) => void) | null = null
  onopen: ((ev: Event) => void) | null = null
  onclose: ((ev: CloseEvent) => void) | null = null
  onerror: ((ev: Event) => void) | null = null
  constructor(url: string) {
    this.url = url
    MockWebSocket.last = this
    setTimeout(() => this.onopen && this.onopen(new Event("open")))
  }
  close() {
    setTimeout(() => this.onclose && this.onclose(new CloseEvent("close")))
  }
  emit(data: unknown) {
    if (this.onmessage) {
      const ev = new MessageEvent("message", { data: JSON.stringify(data) })
      this.onmessage(ev)
    }
  }
  send() {}
}

function Probe({ cb }: { cb: (m: Record<string, any>) => void }) {
  const map = useTicker()
  cb(map)
  return null
}

beforeEach(() => {
  vi.stubGlobal("WebSocket", MockWebSocket as unknown as typeof WebSocket)
  localStorage.setItem("watchlist", JSON.stringify(["btcusdt"]))
})

afterEach(() => {
  vi.unstubAllGlobals()
  localStorage.clear()
  MockWebSocket.last = null
})

describe("TickerContext", () => {
  it("updates map upon receiving 24h ticker", async () => {
    const spy = vi.fn()

    render(
      <SymbolsProvider>
        <TickerProvider>
          <Probe cb={spy} />
        </TickerProvider>
      </SymbolsProvider>
    )

    const sock = MockWebSocket.last as MockWebSocket
    expect(sock).toBeTruthy()

    sock.emit({
      stream: "btcusdt@ticker",
      data: {
        s: "BTCUSDT",
        c: "68000.12",
        b: "67990.00",
        a: "68010.00",
        P: "2.34",
        E: Date.now(),
      },
    })

    await vi.waitUntil(
      () =>
        spy.mock.calls.some(([map]) => {
          const entry = map["btcusdt"]
          return entry && entry.c === "68000.12" && entry.P === "2.34"
        }),
      { timeout: 800 }
    )

    const last = spy.mock.calls.at(-1) as [Record<string, any>]
    expect(last[0]).toHaveProperty("btcusdt")
    expect(last[0]["btcusdt"]).toMatchObject({
      c: "68000.12",
      b: "67990.00",
      a: "68010.00",
      P: "2.34",
    })
  })
})
