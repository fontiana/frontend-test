import styled from "styled-components";

export const PanelRight = styled.div`
  background: #fff;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  display: flex;
  flex-direction: column;
  padding: 16px;
`;

export const PanelHeaderRight = styled.div`
  display: grid;
  align-items: center;
  gap: 3px;
  grid-template-columns: 1fr auto;
`;

export const HeaderButton = styled.button`
  border: 0;
  border-radius: 4px;
  cursor: pointer;
  background: #2597a7;
  height: 35px;
  width: 35px;
`;

export const SymbolListWrapper = styled.div`
  overflow-x: auto; 
  margin-top: 8px;
  display: block; 
  width: 100%;
`;

export const HeaderRow = styled.div`
  display: flex;
  font-weight: bold;
  background-color: #eeeeee;
  padding: 8px;
  min-width: 600px;  
`;

export const HeaderCell = styled.div`
  flex: 1 0 120px;  
  padding: 8px 0;
  font-size: 13px;
`;

export const Row = styled.div`
  display: flex;
  padding: 8px;
  min-width: 600px; 
  
  &:hover {
    background-color: #edfdff;
  }
`;

export const RowCell = styled.div<{ colSpan?: number }>`
  flex: 1 0 120px; 
  padding: 8px 0;
  font-size: 13px;
`;

export const PctUp = styled.span`
  background-color: #e6f9ee;
  color: #047857;
  padding: 4px 8px;
  border-radius: 9999px;
  font-weight: 600;
  font-size: 13px;
  border: 1px solid #d3f5e2;
`;

export const PctDown = styled.span`
  background-color: #fee2e2;
  color: #b91c1c;
  padding: 4px 8px;
  border-radius: 9999px;
  font-weight: 600;
  font-size: 13px;
  border: 1px solid #b91c1c;
`;
