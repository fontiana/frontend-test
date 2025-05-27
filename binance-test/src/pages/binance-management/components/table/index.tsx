import React, { useEffect, useRef } from "react";
import "./index.styles.css";
import { SymbolInfo } from "../../../../types/exchange-info-model";
import { useSymbolList } from "../../../../contexts/list-context";

const Table: React.FC = () => {
  const { lists, activeListName } = useSymbolList();
  const [symbols, setSymbols] = React.useState<SymbolInfo[]>([]);
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const activeList = lists.find((list) => list.name === activeListName);
    if (!activeList || activeList.symbols.length === 0) return;

    const streams = activeList.symbols
      .map((s) => `${s.symbol.toLowerCase()}@ticker`)
      .join("/");

    wsRef.current = new WebSocket(
      `wss://data-stream.binance.com/stream?streams=${streams}`
    );

    wsRef.current.onmessage = (event) => {
      const message = JSON.parse(event.data);
      const payload = message.data;

      const symbol = payload.s;

      setSymbols((prev) => {
        const existingSymbol = prev.find((s) => s.symbol === symbol);

        if (existingSymbol) {
          return prev.map((s) =>
            s.symbol === symbol
              ? {
                  ...s,
                  lastPrice: payload.c,
                  bidPrice: payload.b,
                  askPrice: payload.a,
                  priceChangePercent: payload.P,
                }
              : s
          );
        }

        return prev;
      });
    };

    return () => {
      wsRef.current?.close();
    };
  }, [lists, activeListName]);

  useEffect(() => {
    console.log("Active list changed:", activeListName);

    const activeList = lists.find((list) => list.name === activeListName);
    if (!activeList) return;
    setSymbols(activeList.symbols);
  }, [lists, activeListName]);

  return (
    <table className="price-table">
      <thead>
        <tr>
          <th>Symbol</th>
          <th>Last Price</th>
          <th>Bid Price</th>
          <th>Ask Price</th>
          <th>Price Change (%)</th>
        </tr>
      </thead>
      <tbody>
        {symbols.map((symbol) => (
          <tr key={symbol.symbol}>
            <td>{symbol.symbol}</td>
            <td>{symbol.lastPrice}</td>
            <td>{symbol.bidPrice}</td>
            <td>{symbol.askPrice}</td>
            <td>
              <span
                className={`price-change ${
                  parseFloat(symbol.priceChangePercent) >= 0
                    ? "positive"
                    : "negative"
                }`}
              >
                {symbol.priceChangePercent}%
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Table;
