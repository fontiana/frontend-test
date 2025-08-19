import styled from "styled-components";

export const PanelLeft = styled.div`
  background: #fff;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  display: flex;
  flex-direction: column;

  @media(max-width: 768px) {
    margin-bottom: 10px;
  }
`;

export const PanelHeader = styled.div`
  padding: 16px 8px 0px 8px;
`;

export const SearchWrapper = styled.div`
  position: relative;
  width: 100%;
`;

export const SearchInput = styled.input`
  width: 100%;
  padding: 8px 36px 8px 12px; 
  border-radius: 4px;
  border: 1px solid #d1d5db;
  font-size: 14px;
  height: 33;
`;

export const SearchIcon = styled.div`
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
  font-size: 16px;
`;

export const SymbolListWrapper = styled.div`
  max-height: 420px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  margin: 8px;
  border: 1px solid #ececec;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  background-color: #eeeeee;
  padding: 14px;
  font-size: 13px;
`;

export const HeaderText = styled.div`
  margin-left: 20px;
  font-weight: bold;
`;

export const Row = styled.div`
  display: flex;
  align-items: center;
  padding: 8px 14px;

  &:hover {
    background-color: #edfdff;
  }

  label {
    display: flex;       
    align-items: center;  
    width: 100%;         
    cursor: pointer; 
  }
`;

export const RowText = styled.div`
  margin-left: 20px;
  font-size: 13px;
  flex: 1;
  padding: 8px;
`;

export const RowCheckbox = styled.input`
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  width: 18px;
  height: 18px;
  border-radius: 3px;
  cursor: pointer;
  position: relative;

  -moz-appearance: none;
  appearance: none;
  width: 18px;
  height: 18px;
  border: 1px solid #d7d7d7;
  border-radius: 3px;
  cursor: pointer;
  position: relative;
  background-color: #fff;

  &:checked {
    background-color: #2597a7;
    border-color: #2597a7;
  }

  &:checked::after {
    content: "";
    position: absolute;
    top: 2px;
    left: 5.5px;
    width: 4px;
    height: 8px;
    border: solid #232323ff;
    border-width: 0 2px 2px 0;
    transform: rotate(45deg);
  }
`;

export const Btn = styled.button`
  margin: 16px 8px;
  padding: 8px;
  background-color: #2597a7;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
`;

export const Spinner = styled.div`
  align-self: center;
  margin: 25px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid #2597a7;
  border-radius: 50%;
  width: 25px;
  height: 25px;
  animation: spin 1s linear infinite;

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;
