import { Row } from "antd";
import styled from "styled-components";

export const AppContainer = styled(Row)`
  height: 500px;

  @media (max-width: 768px) {
    height: auto;
  }
`;
