import { useEffect, useRef, useState } from "react";

export interface TickerData {
  e?: string;
  E?: number;
  s: string;
  p?: string;
  P?: string;
  c?: string;
  b?: string;
  a?: string;
}

export function useBinanceWS(symbols: string[]) {
  const [prices, setPrices] = useState<Record<string, TickerData>>({});
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimer = useRef<number | null>(null);
  const backoffRef = useRef(1000);

  useEffect(() => {
    if (wsRef.current) wsRef.current.close();
    if (reconnectTimer.current) clearTimeout(reconnectTimer.current);


    const connect = () => {
      const streams = symbols.map((s) => `${s.toLowerCase()}@ticker`).join("/");
      const url = `wss://data-stream.binance.com/stream?streams=${streams}`;
      const ws = new WebSocket(url);
      wsRef.current = ws;

      ws.onopen = () => {
        backoffRef.current = 1000;
      };

      ws.onmessage = (evt) => {
        try {
          const payload = JSON.parse(evt.data);
          const data: TickerData = payload.data ?? payload;
          if (!data?.s) return;
          setPrices((prev) => ({ ...prev, [data.s]: data }));
        } catch (e) {
          console.error("Erro parse WS", e);
        }
      };

      ws.onclose = () => {
        const delay = Math.min(backoffRef.current, 15000);
        reconnectTimer.current = window.setTimeout(() => {
          backoffRef.current = Math.min(backoffRef.current * 2, 15000);
          connect();
        }, delay);
      };
    };

    connect();
    return () => {
      if (wsRef.current) wsRef.current.close();
      if (reconnectTimer.current) clearTimeout(reconnectTimer.current);
    };
  }, [symbols.join(",")]);

  return { prices };
}
