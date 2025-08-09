import { Input } from "antd";
import type { ChangeEvent } from "react";
import { useExchangeInfo } from "../../context/exchange-info-context";

const { Search } = Input;

const SearchInput = () => {
  const { updateSearchTerm, searchTerm, isSearching } = useExchangeInfo();

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    const processedValue = e.target.value.replace(/\d/g, "").toUpperCase();

    updateSearchTerm(processedValue);
  };

  return (
    <Search
      loading={isSearching}
      placeholder="Search symbols"
      onChange={handleSearchChange}
      value={searchTerm}
      allowClear
    />
  );
};

export default SearchInput;
