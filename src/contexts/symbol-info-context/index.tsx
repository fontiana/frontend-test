import { createContext, useContext, useEffect, useRef, useState } from "react";
import { CreatedLists, TSymbolInfoContext } from "./types";
import { SymbolInfo } from "../../components/table-data";
import { variables } from "../../constants/env-variables";

const initialValue = {
  createdLists: {} as CreatedLists,
  currentList: [],
}

export const SymbolInfoContext = createContext<TSymbolInfoContext>({} as TSymbolInfoContext);

let numberList = 0;

export function SymbolInfoProvider({children}: {children: React.ReactElement}) {
  const [createdLists, setCreatedLists] = useState<CreatedLists>(initialValue.createdLists);
  const [symbolsData, setSimbolsData] = useState<SymbolInfo[]>([]);
  const [currentList, setCurrentList] = useState<string[]>([]);
  const [selectValue, setSelectValue] = useState<string>("");
  
  const socketRef = useRef<WebSocket>();

  function handleCreatedLists() {
    if(!currentList.length) {
      alert("select a symbol");
      return;
    }
    numberList += 1;
    setCreatedLists((oldState) => {
      const newCreatedList = {
        [`list ${numberList}`]: currentList
      };
      return {...oldState, ...newCreatedList};
    });
    setCurrentList([]);
    setSimbolsData([]);
  }

  function handleSaveEdit() {
    setCreatedLists((oldState) => {
      const crestedList = oldState;
      crestedList[selectValue] = currentList;
      return {...crestedList};
    });
    setCurrentList([]);
    setSimbolsData([]);
    setSelectValue("");
  }

  function handleSelectList(listName: string) {
    const createdList = createdLists[listName];
    setCurrentList(createdList);
    setSimbolsData([]);
    setSelectValue(listName);
    const listSymbolData = createdList.map((symbol) => ({
      symbol: symbol,
      lastPrice: "0",
      bidPrice: "0",
      askPrice: "0",
      priceChange: "0"
    }));
    setSimbolsData(listSymbolData);
  }

  function handleRemoveSymbol(symbol:string) {
    setCurrentList((oldState) => {
      const listSymbols = oldState;
   
      const newListSymbols = listSymbols.filter((item) => item !== symbol);
     
      return [...newListSymbols];
    });
    setSimbolsData((oldState) => {
      return oldState.filter((item) => {
        return item.symbol !== symbol;
      });
    });
  }

  function handleAddSymbol(symbol: string) {
    setCurrentList((oldState) => [...oldState, symbol]);
    setSimbolsData((oldState) => {
      return [...oldState, {
        symbol: symbol,
        lastPrice: "0",
        bidPrice: "0",
        askPrice: "0",
        priceChange: "0"
      }];
    });
  }

  useEffect(() => {
    if (socketRef.current) {
      socketRef.current.close();
    }

    if(currentList.length) {
      const streams = currentList.map((item) => {
        return `${item.toLowerCase()}@ticker`
      }).join("/");

      const ws = new WebSocket(`${variables.binance_websocket_url}/stream?streams=${streams}`);
      socketRef.current = ws;
      
      ws.onmessage = (event) => {
        const res = JSON.parse(event.data).data;
        const newSymbol = {
          symbol: res.s,
          lastPrice: res.c,
          bidPrice: res.b,
          askPrice: res.a,
          priceChange: res.P
        }
  
        setSimbolsData((prevList) => {
          const symBolList = prevList;
          const indexSymbolList = symBolList.findIndex((item) => item.symbol === res.s) as number;
          if(indexSymbolList >= 0) {
            symBolList[indexSymbolList] = newSymbol;
            return [...symBolList];
          }else{
            return [...symBolList, newSymbol];
          }
        });
      }

      ws.onclose = () => {}
      
      return () => {
        ws.close();
      }
    }

  }, [currentList]);

  return (
    <SymbolInfoContext.Provider
      value={{
        createdLists,
        setCreatedLists,
        currentList,
        handleAddSymbol,
        handleRemoveSymbol,
        symbolsData,
        handleCreatedLists,
        handleSelectList,
        selectValue,
        handleSaveEdit
      }}
    >
      {children}
    </SymbolInfoContext.Provider>
  );
}

export function useSymbolInfoContext() {
  return useContext(SymbolInfoContext);
}