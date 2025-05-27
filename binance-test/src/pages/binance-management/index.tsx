import Select from "../../components/select";
import Sidebar from "../../components/sider";
import SymbolList from "./components/list";
import Table from "./components/table";
import "./index.styles.css";
import { useSymbolList } from "../../contexts/list-context";

export default function BinanceManagementPage() {
  const { lists, setActiveList, activeListName } = useSymbolList();

  return (
    <div>
      <Sidebar>
        <SymbolList />
      </Sidebar>
      <div className="dashboard-container">
        <div className="dashboard-card">
          <div className="dashboard-header">
            <Select
              value={activeListName}
              onChange={(value) => setActiveList(value)}
              options={lists.map((list) => ({
                label: list.name,
                value: list.name,
              }))}
            />
          </div>
          <Table />
        </div>
      </div>
    </div>
  );
}
