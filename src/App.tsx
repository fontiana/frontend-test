import { Filter } from "./components/filter";
import { TableData } from "./components/table-data";

function App() {
  return (
    <div className="p-4 max-w-7xl grid gap-4 grid-cols-12 m-auto mt-16">
      <div className="border rounded-md col-span-12 lg:col-start-1 lg:col-end-4">
        <Filter />
      </div>
      <div className="col-span-12 space-y-4 lg:col-start-4 lg:col-end-12">
        <TableData />
      </div>
    </div>
  )
}

export default App;
