import { useEffect, useState } from "react";
import { symbolService } from "../../service/symbol";

export function useListSymbols() {
  const [listSimbols, setListSimbols] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    setIsLoading(true)
    symbolService.getAll()
      .then((res) => {
        const listSymbol = res.symbols.map((itemSymbol) => itemSymbol.symbol)
        setListSimbols(listSymbol);
        setIsLoading(false);
      })
      .catch((err) => {
        setError(err)
        setIsLoading(false);
      })
  }, []);

  return {
    listSimbols,
    isLoading,
    error
  }
}