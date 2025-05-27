import "./App.css";
import BinanceManagementPage from "./pages/binance-management";
import { SymbolListProvider } from "./contexts/list-context";

function App() {
  return (
    <SymbolListProvider>
      <BinanceManagementPage />;
    </SymbolListProvider>
  );
}

export default App;
