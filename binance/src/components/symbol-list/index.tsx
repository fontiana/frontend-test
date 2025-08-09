import { Button, Checkbox, Spin, Tag } from "antd";
import { useEffect, useState } from "react";
import { useExchangeInfo } from "../../context/exchange-info-context";
import { useList } from "../../context/list-context";
import ModalMessage from "./modal";
import {
  CheckboxContainer,
  CheckboxContainerHeader,
  ListContainer,
} from "./styles";

const SymbolList = () => {
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState("");

  const { lists, selectedListName, selectList, addSymbolsToList } = useList();

  const { filteredSymbols, loading, selectedSymbols, setSelectedSymbols } =
    useExchangeInfo();

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      const allSymbolNames = filteredSymbols.map((s) => s.symbol);
      setSelectedSymbols(allSymbolNames);
    } else {
      setSelectedSymbols([]);
    }
  };

  const handleSelectOne = (symbol: string, checked: boolean) => {
    if (checked) {
      setSelectedSymbols([...selectedSymbols, symbol]);
    } else {
      setSelectedSymbols(selectedSymbols.filter((item) => item !== symbol));
    }
  };

  const handleOpenModal = (message: string) => {
    setModalIsOpen(true);
    setModalMessage(message);
  };

  const handleAddSymbols = (): void => {
    if (selectedSymbols.length > 10) {
      handleOpenModal("Max symbols limit is 10 items");
      return;
    }

    if (selectedListName === null) {
      setModalIsOpen(true);
      setModalMessage("Select one item before");
      return;
    }
    addSymbolsToList(selectedListName, selectedSymbols);
    setModalIsOpen(true);
    setModalMessage("Added");
    setSelectedSymbols([]);
  };

  useEffect(() => {
    if (!selectedListName && lists.length > 0) {
      selectList(lists[0].name);
    }
  }, [lists, selectedListName, selectList]);

  return (
    <>
      <ListContainer>
        <Spin spinning={loading} tip="Loading...">
          <CheckboxContainerHeader>
            <Checkbox
              checked={
                filteredSymbols.length > 0 &&
                selectedSymbols.length === filteredSymbols.length
              }
              indeterminate={
                selectedSymbols.length > 0 &&
                selectedSymbols.length < filteredSymbols.length
              }
              onChange={(e) => handleSelectAll(e.target.checked)}
            >
              Symbol
            </Checkbox>
          </CheckboxContainerHeader>

          {filteredSymbols.slice(0, 100).map((symbol) => (
            <CheckboxContainer key={symbol.symbol}>
              <Checkbox
                checked={selectedSymbols.includes(symbol.symbol)}
                onChange={(e) =>
                  handleSelectOne(symbol.symbol, e.target.checked)
                }
              >
                {symbol.symbol}
              </Checkbox>
            </CheckboxContainer>
          ))}
        </Spin>
      </ListContainer>
      <Button
        type="primary"
        onClick={handleAddSymbols}
        disabled={selectedSymbols.length === 0 || selectedSymbols.length > 10}
      >
        {`Add to list ${selectedSymbols.length} items`}
        {selectedSymbols.length > 10 && <Tag color="error">Max 10</Tag>}
      </Button>
      <ModalMessage message={modalMessage} isOpened={modalIsOpen} />
    </>
  );
};

export default SymbolList;
