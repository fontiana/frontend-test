export interface SymbolInfo {
  symbol: string;
  status: string;
  baseAsset: string;
  quoteAsset: string;
}

export async function fetchExchangeInfo(): Promise<SymbolInfo[]> {
  const response = await fetch("https://api.binance.com/api/v3/exchangeInfo");

  if (!response.ok) {
    throw new Error("Failed to fetch exchange info");
  }

  const data = await response.json();
  return data.symbols;
}
