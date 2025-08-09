import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useTransition,
  type PropsWithChildren,
} from "react";
import { getExchangeInfo } from "../services/binance-service";
import type {
  ExchangeInfo,
  Symbol as SymbolType,
} from "../types/exchange-info";

export interface TickerData {
  symbol: string;
  lastPrice: number;
  bidPrice: number;
  askPrice: number;
  priceChange: number;
}

type TickerDataMap = {
  [symbol: string]: TickerData;
};

interface ExchangeInfoContextType {
  error: string | null;
  exchangeInfo: ExchangeInfo | null;
  filteredSymbols: SymbolType[];
  loading: boolean;
  isSearching: boolean;
  searchTerm: string;
  selectedSymbols: string[];
  tickerData: TickerDataMap;
  getSymbolDetails: (symbol: string) => SymbolType | null;
  setSelectedSymbols: (symbols: string[]) => void;
  updateSearchTerm: (term: string) => void;
}

const ExchangeInfoContext = createContext<ExchangeInfoContextType>({
  exchangeInfo: null,
  loading: true,
  isSearching: false,
  error: null,
  filteredSymbols: [],
  searchTerm: "",
  selectedSymbols: [],
  tickerData: {},
  getSymbolDetails: () => null,
  updateSearchTerm: () => {},
  setSelectedSymbols: () => {},
});

export const ExchangeInfoProvider = ({ children }: PropsWithChildren) => {
  const [exchangeInfo, setExchangeInfo] = useState<ExchangeInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSymbols, setSelectedSymbols] = useState<string[]>([]);
  const [tickerData, setTickerData] = useState<TickerDataMap>({});
  const [isPending, startTransition] = useTransition();
  const [inputValue, setInputValue] = useState("");

  const updateSearchTerm = useCallback((term: string) => {
    const formattedTerm = term.toUpperCase().replace(/[^A-Z]/g, "");
    setInputValue(formattedTerm);
  }, []);

  const filteredSymbols = useMemo((): SymbolType[] => {
    if (!exchangeInfo?.symbols) {
      return [];
    }
    if (!searchTerm) {
      return exchangeInfo.symbols;
    }

    return exchangeInfo.symbols.filter((s) => s.symbol.includes(searchTerm));
  }, [exchangeInfo, searchTerm]);

  const getSymbolDetails = useCallback(
    (symbolName: string): SymbolType | null => {
      if (!exchangeInfo?.symbols) {
        return null;
      }
      const foundSymbol = exchangeInfo.symbols.find(
        (s) => s.symbol === symbolName
      );
      return foundSymbol || null;
    },
    [exchangeInfo]
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getExchangeInfo();
        setExchangeInfo(data);
      } catch (err) {
        setError(`Error fetching data ${err}`);
        console.error("Error fetching data", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (selectedSymbols.length === 0) {
      setTickerData({});
      return;
    }
  }, [selectedSymbols]);

  useEffect(() => {
    const handler = setTimeout(() => {
      startTransition(() => {
        setSearchTerm(inputValue);
      });
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [inputValue]);

  return (
    <ExchangeInfoContext.Provider
      value={{
        exchangeInfo,
        loading,
        error,
        isSearching: isPending,
        filteredSymbols,
        searchTerm: inputValue,
        selectedSymbols,
        tickerData,
        getSymbolDetails,
        updateSearchTerm,
        setSelectedSymbols,
      }}
    >
      {children}
    </ExchangeInfoContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useExchangeInfo = () => useContext(ExchangeInfoContext);
