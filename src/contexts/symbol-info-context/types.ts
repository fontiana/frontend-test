import { Dispatch, SetStateAction } from "react";

export type CreatedLists = {
  [key: string]: string[];
}

export type TSymbolInfoContext = {
  createdLists: CreatedLists;
  setCreatedLists: Dispatch<SetStateAction<CreatedLists>>
  currentList: string[];
  handleAddSymbol: (symbol: string) => void;
  handleRemoveSymbol: (symbol: string) => void;
  symbolsData: any;
  handleCreatedLists: () => void;
  handleSelectList: (listName: string) => void;
  selectValue: string;
  handleSaveEdit: () => void
}