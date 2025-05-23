"use client";
import { useEffect } from "react";
import "./styles.scss";
import { useSymbolContext } from "@/context/SymbolContext";

export default function SymbolTable() {
  const { symbols, tickers, updateTicker } = useSymbolContext();

  useEffect(() => {
    if (symbols.length === 0) return;

    const streams = symbols.map((s) => s.toLowerCase() + "@ticker").join("/");
    const ws = new WebSocket(`wss://stream.binance.com:9443/stream?streams=${streams}`);

    ws.onmessage = (event) => {
      const message = JSON.parse(event.data);
      const data = message.data;

      updateTicker({
        symbol: data.s,
        lastPrice: data.c,
        bestBid: data.b,
        bestAsk: data.a,
        priceChangePercent: data.P,
      });
    };

    return () => ws.close();
  }, [symbols]);

  return (
    <main className="symbol-table-container">
      <div className="table">
        <table>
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
            {symbols.map((symbol) => {
              const ticker = tickers[symbol] || {
                lastPrice: "-",
                bestBid: "-",
                bestAsk: "-",
                priceChangePercent: "-",
              };
              return (
                <tr key={symbol}>
                  <td>{symbol}</td>
                  <td>{ticker.lastPrice}</td>
                  <td>{ticker.bestBid}</td>
                  <td>{ticker.bestAsk}</td>
                  <td>{ticker.priceChangePercent}%</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </main>
  );
}
