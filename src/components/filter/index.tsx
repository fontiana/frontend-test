import { useSymbolInfoContext } from "../../contexts/symbol-info-context";
import { ListSymbols } from "../list-symbols";
import { Select, SelectTrigger, SelectContent, SelectValue , SelectItem} from "../ui/select";

export function Filter() {
  const { createdLists, handleSelectList, selectValue } = useSymbolInfoContext();

  return (
    <div className="w-full space-y-6 p-6">
      <ListSymbols />

      <section className="space-y-4">
        <h2 className="font-bold text-lg">Created Lists</h2>
        <Select 
          onValueChange={handleSelectList}
          value={selectValue}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select a list" />
          </SelectTrigger>
          <SelectContent>
            {
              Object.keys(createdLists).map((key) => {
                return (
                  <SelectItem value={key} key={key}>{key}</SelectItem>
                )
              })
            }
          </SelectContent>
        </Select>
      </section>
    </div>
  );
}