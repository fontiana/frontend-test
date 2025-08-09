import { Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import { useEffect, useState } from "react";
import type { TickerData } from "../../context/exchange-info-context";
import { useList } from "../../context/list-context";

interface BinanceTickerData {
  s: string;
  c: string;
  b: string;
  a: string;
  P: string;
}

const SymbolTable = () => {
  const { selectedList } = useList();
  const [tableData, setTableData] = useState<TickerData[]>([]);

  const cols: ColumnsType<TickerData> = [
    { title: "Symbol", dataIndex: "symbol" },
    { title: "Last Price", dataIndex: "lastPrice" },
    { title: "Bid Price", dataIndex: "bidPrice" },
    { title: "Ask Price", dataIndex: "askPrice" },
    {
      title: "Price Change (%)",
      dataIndex: "priceChange",
      render: (val: number) =>
        val > 0 ? (
          <Tag color="success">{`${val.toFixed(2)}%`}</Tag>
        ) : (
          <Tag color="error">{`${val.toFixed(2)}%`}</Tag>
        ),
    },
  ];

  useEffect(() => {
    if (selectedList?.symbols && selectedList.symbols.length > 0) {
      const items: TickerData[] = selectedList.symbols.map(
        (symbolItem: string) => ({
          symbol: symbolItem,
          lastPrice: 0,
          bidPrice: 0,
          askPrice: 0,
          priceChange: 0,
        })
      );
      setTableData(items);

      const symbolsToStream = selectedList.symbols
        .map((s: string) => `${s.toLowerCase()}@ticker`)
        .join("/");

      const ws = new WebSocket(
        `${import.meta.env.VITE_WEB_SOCKEt}/stream?streams=${symbolsToStream}`
      );

      ws.onopen = () => console.log("WebSocket connected!");
      ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        if (data.data?.s) {
          const ticker: BinanceTickerData = data.data;
          setTableData((prevData) =>
            prevData.map((item) =>
              item.symbol.toLowerCase() === ticker.s.toLowerCase()
                ? {
                    ...item,
                    lastPrice: parseFloat(ticker.c),
                    bidPrice: parseFloat(ticker.b),
                    askPrice: parseFloat(ticker.a),
                    priceChange: parseFloat(ticker.P),
                  }
                : item
            )
          );
        }
      };

      ws.onclose = () => console.log("WebSocket disconnected.");
      ws.onerror = (error) => console.error("WebSocket error:", error);

      return () => ws.close();
    } else {
      setTableData([]);
    }
  }, [selectedList]);

  return <Table columns={cols} dataSource={tableData} rowKey="symbol" />;
};

export default SymbolTable;
