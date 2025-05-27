import React, { createContext, useContext, useState, ReactNode } from "react";
import { SymbolInfo } from "../types/exchange-info-model";

export type SymbolList = {
  name: string;
  symbols: SymbolInfo[];
};

type SymbolListContextType = {
  lists: SymbolList[];
  activeListName: string;
  setActiveList: (listName: string) => void;
  addList: (list: SymbolList) => void;
  removeList: (listName: string) => void;
};

const SymbolListContext = createContext<SymbolListContextType | undefined>(
  undefined
);

export const SymbolListProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [activeListName, setActiveList] = useState("");
  const [lists, setLists] = useState<SymbolList[]>([]);

  const addList = (list: SymbolList) => {
    setLists((prev) => [...prev, list]);
  };

  const removeList = (listName: string) => {
    setLists((prev) => prev.filter((list) => list.name !== listName));
  };

  return (
    <SymbolListContext.Provider
      value={{
        lists,
        activeListName,
        setActiveList,
        addList,
        removeList,
      }}
    >
      {children}
    </SymbolListContext.Provider>
  );
};

export const useSymbolList = () => {
  const context = useContext(SymbolListContext);
  if (!context) {
    throw new Error("useSymbolList must be used within a SymbolListProvider");
  }
  return context;
};
