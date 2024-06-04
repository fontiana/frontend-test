import { useSymbolInfoContext } from "../../contexts/symbol-info-context";
import { useListSymbols } from "../../hooks/use-list-symbols";
import { Checkbox } from "../ui/checkbox";
import { Select, SelectTrigger, SelectContent, SelectValue , SelectItem} from "../ui/select";
import { Skeleton } from "../ui/skeleton";

export function Filter() {
  const { listSimbols, isLoading, error } = useListSymbols();
  const { handleAddSymbol, handleRemoveSymbol, createdLists, handleSelectList, currentList, selectValue } = useSymbolInfoContext();

  return (
    <div className="w-full space-y-6 p-6">
      <section className="space-y-4">
        <h2 className="font-bold text-lg">Symbols</h2>
        <ul className="space-y-4 h-48 overflow-y-scroll">
          {
            !listSimbols.length && isLoading ? (
              <>
                <Skeleton className="h-6 w-full"/>
                <Skeleton className="h-6 w-full"/>
                <Skeleton className="h-6 w-full"/>
                <Skeleton className="h-6 w-full"/>
                <Skeleton className="h-6 w-full"/>
              </>
            ) : (
              listSimbols.map((itemSimbol) => {
                return (
                  <li className="flex items-center gap-2" key={itemSimbol}>
                    <Checkbox id={itemSimbol} checked={currentList.includes(itemSimbol)} onCheckedChange={(checked) => {
                      
                      if(checked) {
                        handleAddSymbol(itemSimbol);
                      }
                      else {
                        handleRemoveSymbol(itemSimbol);
                      }
                    }}/>
                    <span>{itemSimbol}</span>
                  </li>
                )
              })
            )
          }
        </ul>
      </section>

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
  )
}