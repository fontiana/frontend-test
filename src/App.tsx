import { ListsProvider, useLists } from "./context/ListsContext";
import LeftPanel from "./components/LeftPanel";
import RightPanel from "./components/RightPanel";
import { useBinanceSymbols } from "./hooks/useBinanceSymbols";
import { useBinanceWS } from "./hooks/useBinanceWS";
import { nextListName } from "./utils/format";
import { AppWrapper, Container } from "./styled";
import "./App.css"; 

function AppContent() {
  const allSymbols = useBinanceSymbols();
  const { lists, currentList, setCurrentList, addSymbolsToCurrentList, createNewList } = useLists();
  const currentSymbols = lists[currentList] ?? [];
  const { prices } = useBinanceWS(currentSymbols);

  return (
    <AppWrapper>
      <Container>
        <LeftPanel
          allSymbols={allSymbols}
          addSelected={addSymbolsToCurrentList}
          selectedSymbols={currentSymbols}
        />
        <RightPanel
          currentList={currentList}
          lists={lists}
          setCurrentList={setCurrentList}
          createNewList={() => createNewList(nextListName(lists))}
          symbolsData={prices}
        />
      </Container>
    </AppWrapper>
  );
}

export default function App() {
  return (
    <ListsProvider>
      <AppContent />
    </ListsProvider>
  );
}
