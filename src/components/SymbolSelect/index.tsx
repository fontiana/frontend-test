"use client";
import { useEffect, useState } from "react";
import SymbolSearch from "../SymbolSearch";
import { fetchExchangeInfo, SymbolInfo } from "../../services/binance";
import "./styles.scss";
import { useSymbolContext } from "@/context/SymbolContext";

export default function SymbolSelect() {
  const [symbols, setSymbols] = useState<SymbolInfo[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [toSeatch, setToSearch] = useState<string>("");
  const { addSymbols } = useSymbolContext();

  useEffect(() => {
    fetchExchangeInfo()
      .then(setSymbols)
      .catch((err) => console.error("Erro ao buscar símbolos:", err));
  }, []);

  const toggleSymbol = (symbol: string) => {
    setSelected((prev) =>
      prev.includes(symbol)
        ? prev.filter((s) => s !== symbol)
        : [...prev, symbol]
    );
  };

  const filteredSymbols = symbols.filter((sym) =>
  sym.symbol.toLowerCase().includes(toSeatch.toLowerCase())
);
const allVisibleSymbols = filteredSymbols.slice(0, 50);
  const allSelected = allVisibleSymbols.every((sym) =>
    selected.includes(sym.symbol)
  );

  const toggleAll = () => {
    if (allSelected) {
      // desmarcar todos
      setSelected((prev) =>
        prev.filter(
          (s) => !allVisibleSymbols.map((sym) => sym.symbol).includes(s)
        )
      );
    } else {
      // marcar todos
      const symbolsToAdd = allVisibleSymbols
        .map((sym) => sym.symbol)
        .filter((s) => !selected.includes(s));

      setSelected((prev) => [...prev, ...symbolsToAdd]);
    }
  };

  return (
    <aside className="symbol-select-container">
      <SymbolSearch value={toSeatch} onChange={setToSearch} />
      <div className="symbol-list">
        <div>
          <label className="main-label">
            <input
              type="checkbox"
              checked={!!allSelected}
              onChange={toggleAll}
            />
            <p>Symbol</p>
          </label>

          {allVisibleSymbols.map((sym) => (
            <label key={sym.symbol}>
              <input
                type="checkbox"
                checked={selected.includes(sym.symbol)}
                onChange={() => toggleSymbol(sym.symbol)}
              />
              <p>{sym.symbol}</p>
            </label>
          ))}
        </div>
      </div>
      <button className="btn-add" onClick={() => addSymbols(selected)}>
        Add to List
      </button>
    </aside>
  );
}
