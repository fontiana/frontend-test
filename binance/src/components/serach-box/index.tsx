import Box from "../box";
import SearchInput from "../search-input";
import SymbolList from "../symbol-list";
import { SearchBoxContent } from "./styles";

const SearchBox = () => {
  return (
    <Box>
      <SearchBoxContent>
        <SearchInput />
        <SymbolList />
      </SearchBoxContent>
    </Box>
  );
};

export default SearchBox;
