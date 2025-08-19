import React from "react";
import ReactSelect, { SingleValue } from "react-select";
import { TickerData } from "../../hooks/useBinanceWS";
import { fmt, fmtPct } from "../../utils/format";
import { Plus } from "lucide-react";
import { reactSelectCustomStyles } from "../../utils/reactSelectStyles";
import {
  PanelRight,
  PanelHeaderRight,
  HeaderButton,
  SymbolListWrapper,
  Row,
  RowCell,
  PctUp,
  PctDown,
  HeaderRow,
  HeaderCell
} from "./styled";

interface RightPanelProps {
  currentList: string;
  lists: Record<string, string[]>;
  setCurrentList: (list: string) => void;
  createNewList: (name: string) => void;
  symbolsData: Record<string, TickerData>;
}

export default function RightPanel({
  currentList,
  lists,
  setCurrentList,
  createNewList,
  symbolsData,
}: RightPanelProps) {
  const currentSymbols = lists[currentList] ?? [];

  const options = Object.keys(lists).map((name) => ({ value: name, label: name }));
  const selectedOption = options.find((opt) => opt.value === currentList) || null;

  return (
    <PanelRight data-testid="right-panel">
      <PanelHeaderRight>
          <ReactSelect
            value={selectedOption}
            onChange={(option: SingleValue<{ value: string; label: string }>) =>
              option && setCurrentList(option.value)
            }
            options={options}
            isSearchable
            placeholder="Selecione uma lista..."
            styles={reactSelectCustomStyles}
          />
        <HeaderButton onClick={() => createNewList(currentList)}>
           <Plus size={12} color="#fff" style={{marginTop: 3}}/> 
        </HeaderButton>
      </PanelHeaderRight>

      <SymbolListWrapper>
        <HeaderRow>
          <HeaderCell>Symbol</HeaderCell>
          <HeaderCell>Last Price</HeaderCell>
          <HeaderCell>Bid Price</HeaderCell>
          <HeaderCell>Ask Price</HeaderCell>
          <HeaderCell>Price Change (%)</HeaderCell>
        </HeaderRow>

        {currentSymbols.map((s) => {
          const d = symbolsData[s];
          const pct = d?.P ? Number(d.P) : undefined;
          const pctUp = typeof pct === "number" && pct >= 0;
          return (
            <Row key={s}>
              <RowCell>{s}</RowCell>
              <RowCell>{d?.c ? fmt.format(Number(d.c)) : "—"}</RowCell>
              <RowCell>{d?.b ? fmt.format(Number(d.b)) : "—"}</RowCell>
              <RowCell>{d?.a ? fmt.format(Number(d.a)) : "—"}</RowCell>
              <RowCell>
                {pct !== undefined ? (
                  pctUp ? <PctUp>+{fmtPct.format(pct)}%</PctUp> : <PctDown>{fmtPct.format(pct)}%</PctDown>
                ) : "—"}
              </RowCell>
            </Row>
          );
        })}

        {currentSymbols.length === 0 && (
          <Row>
            <RowCell colSpan={5}>Select at least one symbol.</RowCell>
          </Row>
        )}
      </SymbolListWrapper>
    </PanelRight>
  );
}
