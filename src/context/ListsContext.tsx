import React, { createContext, useContext, useState, ReactNode } from "react";

interface ListsState {
  lists: Record<string, string[]>;
  currentList: string;
}

interface ListsContextType extends ListsState {
  setCurrentList: (list: string) => void;
  addSymbolsToCurrentList: (symbols: string[]) => void;
  createNewList: (name: string) => void;
}

const ListsContext = createContext<ListsContextType | undefined>(undefined);

export const ListsProvider = ({ children }: { children: ReactNode }) => {
  const [lists, setLists] = useState<Record<string, string[]>>({ "List A": [] });
  const [currentList, setCurrentList] = useState<string>("List A");

  const addSymbolsToCurrentList = (symbols: string[]) => {
    if (symbols.length === 0) return;
    setLists((prev) => {
      const merged = Array.from(new Set([...(prev[currentList] ?? []), ...symbols]));
      return { ...prev, [currentList]: merged };
    });
  };

  const createNewList = (name: string) => {
    if (!name) return;
    setLists((prev) => ({ ...prev, [name]: [] }));
    setCurrentList(name);
  };

  return (
    <ListsContext.Provider
      value={{ lists, currentList, setCurrentList, addSymbolsToCurrentList, createNewList }}
    >
      {children}
    </ListsContext.Provider>
  );
};

export function useLists() {
  const context = useContext(ListsContext);
  if (!context) throw new Error("useLists must be used within a ListsProvider");
  return context;
}
