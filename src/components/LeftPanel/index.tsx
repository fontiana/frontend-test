import React, { useState, useMemo } from "react";
import {
  PanelLeft,
  PanelHeader,
  SearchInput,
  SymbolListWrapper,
  Row as StyledRow,
  RowCheckbox,
  RowText,
  Header,
  HeaderText,
  Btn,
  SearchWrapper,
  SearchIcon,
  Spinner
} from "./styled";
import { Search } from "lucide-react";

interface LeftPanelProps {
  allSymbols: string[];
  addSelected: (symbols: string[]) => void;
  selectedSymbols?: string[];
}

interface RowProps {
  added?: boolean;
}

const Row: React.FC<RowProps & React.HTMLAttributes<HTMLDivElement>> = ({ added, children, ...rest }) => {
  return (
    <StyledRow style={{ backgroundColor: added ? "#e0f7fa" : "transparent" }} {...rest}>
      {children}
    </StyledRow>
  );
};

export default function LeftPanel({ allSymbols, addSelected, selectedSymbols = [] }: LeftPanelProps) {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Record<string, boolean>>({});
  const [filter, setFilter] = useState(false);

  const filteredSymbols = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return allSymbols.slice(0, 500);
    return allSymbols.filter((s) => s.toLowerCase().includes(q)).slice(0, 500);
  }, [allSymbols, search]);

  const handleAddSelected = () => {
    const toAdd = Object.keys(selected).filter((k) => selected[k]);
    addSelected(toAdd);
    setSelected({});
  };

  const allSelected = filteredSymbols.every((s) => selected[s]) && filteredSymbols.length > 0;

  return (
    <PanelLeft data-testid="left-panel">
      <PanelHeader>
        <SearchWrapper>
          <SearchInput
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setFilter(true);
            }}
            placeholder="Search"
          />
          <SearchIcon>
            <Search size={16} color="#9f9f9f" />
          </SearchIcon>
        </SearchWrapper>
      </PanelHeader>

      <SymbolListWrapper>
        <Header>
          <RowCheckbox
            type="checkbox"
            checked={allSelected}
            onChange={(e) => {
              const checked = e.target.checked;
              const update: Record<string, boolean> = {};
              filteredSymbols.forEach((s) => (update[s] = checked));
              setSelected(update);
            }}
          />
          <HeaderText>Symbol</HeaderText>
        </Header>

        {filteredSymbols.map((symbol) => (
          <Row key={symbol} added={selectedSymbols.includes(symbol)}>
            <label>
              <RowCheckbox
                type="checkbox"
                checked={!!selected[symbol] || selectedSymbols.includes(symbol)}
                onChange={(e) =>
                  setSelected((prev) => ({ ...prev, [symbol]: e.target.checked }))
                }
              />
              <RowText>{symbol}</RowText>
            </label>
          </Row>
        ))}

        {(filteredSymbols.length === 0 && !filter) && <Spinner />}
        {(filteredSymbols.length === 0 && filter) && 
          <RowText style={{marginLeft: 0}}>No symbols found.</RowText>
        }
      </SymbolListWrapper>

      <Btn onClick={handleAddSelected}>Add to List</Btn>
    </PanelLeft>
  );
}
