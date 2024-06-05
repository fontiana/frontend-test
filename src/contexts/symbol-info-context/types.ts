import { Dispatch, SetStateAction } from "react";
import { SymbolInfo } from "../../components/table-data";

export type CreatedLists = {
  [key: string]: string[];
}

export type TSymbolInfoContext = {
  createdLists: CreatedLists;
  setCreatedLists: Dispatch<SetStateAction<CreatedLists>>
  currentList: string[];
  handleAddSymbol: (symbol: string) => void;
  handleRemoveSymbol: (symbol: string) => void;
  symbolsData: SymbolInfo[];
  handleCreatedLists: () => void;
  handleSelectList: (listName: string) => void;
  selectValue: string;
  handleSaveEdit: () => void;
}