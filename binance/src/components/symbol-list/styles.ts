import styled, { css } from "styled-components";

const sharedStyles = css`
  display: flex;
  align-items: center;
  box-sizing: border-box;
  padding: 16px;
`;

export const CheckboxContainer = styled.div`
  ${sharedStyles}
  &:hover {
    background: #b5f5ec;
  }
`;
export const CheckboxContainerHeader = styled.div`
  ${sharedStyles}
  background: #d9d9d9;
`;

export const ListContainer = styled.div`
  display: flex;
  flex-direction: column;
  border: 1px solid #ddd;
  flex: 1;
  overflow-y: auto;
  min-height: 0;
`;
