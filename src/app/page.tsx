import SymbolSelect from "@/components/SymbolSelect";
import "./styles.scss";
import SymbolTable from "@/components/SymbolTable";
export default function Home() {
  return (
    <div className="app-container">
      <SymbolSelect />
      <SymbolTable />
    </div>
  );
}
