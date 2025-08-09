import { Col } from "antd";
import { AppContainer } from "./app-styles";
import Box from "./components/box";
import ContentHeader from "./components/content-header";
import SearchBox from "./components/serach-box";
import SymbolTable from "./components/symbol-table";

const App = () => {
  return (
    <AppContainer gutter={16}>
      <Col xs={24} md={7}>
        <SearchBox />
      </Col>

      <Col xs={24} md={17}>
        <Box>
          <ContentHeader />
          <SymbolTable />
        </Box>
      </Col>
    </AppContainer>
  );
};

export default App;
