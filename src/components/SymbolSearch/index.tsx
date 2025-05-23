import { FiSearch } from "react-icons/fi";
import "./styles.scss";

interface SymbolSearchProps {
  value: string;
  onChange: (e: string) => void;
}
export default function SymbolSearch({ value, onChange }: SymbolSearchProps) {
  return (
    <div className="symbol-search-container">
      <input type="text" placeholder="Search Symbol" value={value} onChange={e => onChange(e.target.value)} />
      <button> <FiSearch /> </button>
    </div>
  );
}
