export type ExchangeInfo = {
  symbols: Array<{
    symbol: string
    status: string
    baseAsset: string
    quoteAsset: string
  }>
}

export type Ticker24hr = {
  e: "24hrTicker"
  E: number
  s: string
  p: string
  P: string
  c: string
  b: string
  a: string
}

export type CombinedStreamMsg =
  | { stream: string; data: Ticker24hr }
  | Ticker24hr
