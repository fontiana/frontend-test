import type { ExchangeInfo } from "../types/binance"

export async function fetchExchangeInfo(): Promise<ExchangeInfo> {
  const res = await fetch("https://api.binance.com/api/v3/exchangeInfo")
  if (!res.ok) throw new Error("Fail to load exchangeInfo")
  return res.json()
}
