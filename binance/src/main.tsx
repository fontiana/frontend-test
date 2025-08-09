import { ConfigProvider } from "antd";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { ExchangeInfoProvider } from "./context/exchange-info-context.tsx";
import { ListProvider } from "./context/list-context.tsx";
import "./index.css";
import { theme } from "./theme/antd.ts";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ConfigProvider theme={theme}>
      <ExchangeInfoProvider>
        <ListProvider>
          <App />
        </ListProvider>
      </ExchangeInfoProvider>
    </ConfigProvider>
  </StrictMode>
);
