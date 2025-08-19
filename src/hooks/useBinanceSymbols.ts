import { useEffect, useState } from "react";

export interface ExchangeInfoResponse {
  symbols: Array<{ symbol: string; status: string; baseAsset: string; quoteAsset: string }>;
}

export function useBinanceSymbols() {
  const [symbols, setSymbols] = useState<string[]>([]);

  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        const res = await fetch("https://api.binance.com/api/v3/exchangeInfo");
        const data: ExchangeInfoResponse = await res.json();
        if (!isMounted) return;
        const tradables = data.symbols
          .filter((s) => s.status === "TRADING")
          .map((s) => s.symbol)
          .sort();
        setSymbols(tradables);
      } catch (e) {
        console.error("Erro ao carregar exchangeInfo", e);
      }
    })();
    return () => {
      isMounted = false;
    };
  }, []);

  return symbols;
}
