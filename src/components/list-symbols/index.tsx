import { useSymbolInfoContext } from "../../contexts/symbol-info-context";
import { useListSymbols } from "../../hooks/use-list-symbols";
import { Checkbox } from "../ui/checkbox";
import { Input } from "../ui/input";
import { Skeleton } from "../ui/skeleton";

export function ListSymbols() {
  const { handleAddSymbol, handleRemoveSymbol, currentList } = useSymbolInfoContext();
  const { listSymbols, isLoading, error, handleFilterSymbol } = useListSymbols();

  if(error) {
    return <p>Unable to load symbols, check your connection or come back later</p>
  }

  return (
    <section className="space-y-4">
      <h2 className="font-bold text-lg">Symbols</h2>
      <Input 
        placeholder="Search for a symbol"
        onChange={(e) => {
          handleFilterSymbol(e.target.value)
        }}
        disabled={!listSymbols.length && isLoading}
      />

      <ul className="space-y-4 h-48 overflow-y-scroll">
        {
          !listSymbols.length && isLoading ? (
            <>
              <Skeleton className="h-6 w-full"/>
              <Skeleton className="h-6 w-full"/>
              <Skeleton className="h-6 w-full"/>
              <Skeleton className="h-6 w-full"/>
              <Skeleton className="h-6 w-full"/>
            </>
          ) : (
            listSymbols.map((itemSymbol) => {
              return (
                <li className="flex items-center gap-2" key={itemSymbol}>
                  <Checkbox id={itemSymbol} checked={currentList.includes(itemSymbol)} onCheckedChange={(checked) => {
                    
                    if(checked) {
                      handleAddSymbol(itemSymbol);
                    }
                    else {
                      handleRemoveSymbol(itemSymbol);
                    }
                  }}/>
                  <span>{itemSymbol}</span>
                </li>
              )
            })
          )
        }
      </ul>
    </section>
  );
}