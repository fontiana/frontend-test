import type {
  ExchangeInfo,
  Symbol as SymbolType,
} from "../types/exchange-info";

export const getSymbolList = (data: ExchangeInfo | null): string[] => {
  if (!data || !data.symbols) {
    return [];
  }
  return data.symbols.map((s) => s.symbol);
};

export const getSymbolDetails = (
  data: ExchangeInfo | null,
  symbol: string
): SymbolType | null => {
  if (!data || !data.symbols) {
    return null;
  }
  const foundSymbol = data.symbols.find((s) => s.symbol === symbol);
  return foundSymbol || null;
};
