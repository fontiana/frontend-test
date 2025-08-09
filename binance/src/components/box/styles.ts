import styled from "styled-components";

export const BoxContainer = styled.div`
  box-shadow: 0 0 3px 0 rgba(0, 0, 0, 0.3);
  border-radius: 5px;
  padding: 24px 12px;
  height: 100%;

  @media (max-width: 768px) {
    height: auto;
    margin-top: 16px;
  }
`;
