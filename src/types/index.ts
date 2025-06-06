export interface SymbolInfo {
  symbol: string;
  baseAsset: string;
  quoteAsset: string;
}

export interface TickerUpdate {
  s: string; // symbol
  c: string; // last price
  b: string; // best bid price
  a: string; // best ask price
  P: string; // price change percent
}