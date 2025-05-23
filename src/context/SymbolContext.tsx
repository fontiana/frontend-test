"use client";
import { createContext, useContext, useState, ReactNode } from "react";

type SymbolTicker = {
  symbol: string;
  lastPrice: string;
  bestBid: string;
  bestAsk: string;
  priceChangePercent: string;
};

type SymbolContextType = {
  symbols: string[];
  addSymbols: (newSymbols: string[]) => void;
  tickers: Record<string, SymbolTicker>;
  updateTicker: (data: SymbolTicker) => void;
};

const SymbolContext = createContext<SymbolContextType | undefined>(undefined);

export function SymbolProvider({ children }: { children: ReactNode }) {
  const [symbols, setSymbols] = useState<string[]>([]);
  const [tickers, setTickers] = useState<Record<string, SymbolTicker>>({});

  const addSymbols = (newSymbols: string[]) => {
    setSymbols(newSymbols);
  };

  const updateTicker = (data: SymbolTicker) => {
    setTickers((prev) => ({ ...prev, [data.symbol]: data }));
  };

  return (
    <SymbolContext.Provider value={{ symbols, addSymbols, tickers, updateTicker }}>
      {children}
    </SymbolContext.Provider>
  );
}

export function useSymbolContext() {
  const context = useContext(SymbolContext);
  if (!context) throw new Error("useSymbolContext must be used within SymbolProvider");
  return context;
}
