import { useEffect, useState } from "react";
import { symbolService } from "../../service/symbol";

let listAllSymbol: string[] = [];

export function useListSymbols() {
  const [listSymbols, setListSymbols] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    setIsLoading(true);
    symbolService.getAll()
      .then((res) => {
        const listSymbol = res.symbols.map((itemSymbol) => itemSymbol.symbol);
        setListSymbols(listSymbol);
        listAllSymbol = listSymbol;
        setIsLoading(false);
      })
      .catch((err) => {
        setError(err);
        setIsLoading(false);
      })
  }, []);

  function handleFilterSymbol(symbol: string) {
    if(!symbol) {
      setListSymbols(listAllSymbol);
      return;
    }

    const newListSymbols = listAllSymbol.filter((itemSymbol) => {
      return itemSymbol.includes(symbol.toUpperCase());
    })

    setListSymbols(newListSymbols);
  }

  return {
    listSymbols,
    isLoading,
    error,
    handleFilterSymbol
  }
}