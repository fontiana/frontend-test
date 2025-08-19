import styled from "styled-components";

export const AppWrapper = styled.div`
  min-height: 100vh;
  padding: 16px;
`;

export const Container = styled.div`
  margin: 0 auto;

  @media(max-width: 768px) {
    max-width: 95%;
  }

  @media(min-width: 768px) {
    grid-template-columns: 1fr 3fr;
    display: grid;
    gap: 16px;
    max-width: 70%;
  }
`;

export const Grid = styled.div`

`;
