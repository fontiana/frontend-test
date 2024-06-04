import { useEffect, useState } from "react";
import { symbolService } from "../../service/symbol";

export function useListSymbols() {
  const [listSimbols, setListSimbols] = useState<string[]>([]);

  useEffect(() => {
    symbolService.getAll()
      .then((res) => {
        const listSymbol = res.symbols.map((itemSymbol) => itemSymbol.symbol)
        setListSimbols([listSymbol[0], listSymbol[1], listSymbol[2]]);
      })
  }, [])

  return {
    listSimbols,
    setListSimbols
  }
}