import { useCallback, useEffect, useState } from "react";
import { SymbolInfo } from "../../../../types/exchange-info-model";
import { BinanceApiService } from "../../../../services/binance-api-service";
import "./index.styles.css";
import {
  SymbolList as ListSymbol,
  useSymbolList,
} from "../../../../contexts/list-context";

const binanceApiService = new BinanceApiService();

const SymbolList: React.FC = () => {
  const [query, setQuery] = useState("");
  const [symbols, setSymbols] = useState<SymbolInfo[]>([]);
  const [selecteds, setSelecteds] = useState<SymbolInfo[]>([]);
  const [symbolList, setSymbolList] = useState<ListSymbol>();
  const { addList } = useSymbolList();

  const fetchSymbols = useCallback(() => {
    binanceApiService
      .getExchangeInfo()
      .then((data) => {
        console.log("Fetched symbols:", data);
        setSymbols(data.symbols);
      })
      .catch((error) => {
        console.error("Failed to fetch symbols:", error);
      });
  }, []);

  const handleAddList = () => {
    if (selecteds.length === 0) {
      alert("Selecione pelo menos um símbolo para criar uma lista.");
      return;
    }
    if (!symbolList) {
      alert("Lista de símbolos não definida.");
      return;
    }
    const newList: ListSymbol = {
      name: symbolList.name,
      symbols: selecteds,
    };
    addList(newList);
    setSelecteds([]);
    setSymbolList(undefined);
  };

  const toggleSelect = (item: SymbolInfo) => {
    const alreadySelected = selecteds.includes(item);
    const newSelected = alreadySelected
      ? selecteds.filter((i) => i.symbol !== item.symbol)
      : [...selecteds, item];

    setSelecteds(newSelected);
  };
  const filteredSymbols = symbols.filter((symbol) =>
    symbol.symbol.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    fetchSymbols();
  }, [fetchSymbols]);

  return (
    <div className="multi-select">
      <div>
        <input
          type="text"
          placeholder="Pesquisar..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="multi-input"
        />
        <ul className="multi-list">
          {filteredSymbols.length > 0 ? (
            filteredSymbols.map((symbol) => (
              <li
                key={symbol.symbol}
                className={`multi-item ${
                  selecteds.includes(symbol) ? "selected" : ""
                }`}
                onClick={() => toggleSelect(symbol)}
              >
                <input
                  type="checkbox"
                  checked={selecteds.includes(symbol)}
                  readOnly
                />
                <span>{symbol.symbol}</span>
              </li>
            ))
          ) : (
            <li className="no-results">Nenhum item encontrado</li>
          )}
        </ul>
      </div>
      <div>
        <input
          type="text"
          placeholder="Nome da lista"
          value={symbolList?.name || ""}
          onChange={(e) =>
            setSymbolList({
              ...symbolList,
              name: e.target.value,
              symbols: symbolList?.symbols || [],
            })
          }
          className="multi-input"
        />
        <button
          className="btn"
          style={{ marginTop: "10px", width: "100%" }}
          onClick={handleAddList}
        >
          Adicionar Lista
        </button>
      </div>
    </div>
  );
};

export default SymbolList;
