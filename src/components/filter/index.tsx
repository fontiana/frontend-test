import { Checkbox } from "../ui/checkbox";
import { Select, SelectTrigger, SelectContent, SelectValue , SelectItem} from "../ui/select";

export function Filter() {
  return (
    <div className="w-full space-y-6 p-6">
      <section className="space-y-4">
        <h2 className="font-bold text-lg">Symbols</h2>
        <ul className="space-y-4 h-48 overflow-y-scroll">
          <li className="flex items-center gap-2">
            <Checkbox />
            <span>ESDJOJS</span>
          </li>

          <li className="flex items-center gap-2">
            <Checkbox />
            ESDJOJS
          </li>

          <li className="flex items-center gap-2">
            <Checkbox />
            ESDJOJS
          </li>

          <li className="flex items-center gap-2">
            <Checkbox />
            ESDJOJS
          </li>

          <li className="flex items-center gap-2">
            <Checkbox />
            ESDJOJS
          </li>

          <li className="flex items-center gap-2">
            <Checkbox />
            ESDJOJS
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-bold text-lg">Created Lists</h2>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Select a list" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="apple">Apple</SelectItem>
            <SelectItem value="banana">Banana</SelectItem>
            <SelectItem value="blueberry">Blueberry</SelectItem>
            <SelectItem value="grapes">Grapes</SelectItem>
            <SelectItem value="pineapple">Pineapple</SelectItem>
          </SelectContent>
        </Select>
      </section>
    </div>
  )
}