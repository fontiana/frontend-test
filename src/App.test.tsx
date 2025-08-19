import { render, screen, within } from "@testing-library/react";
import App from "./App";

jest.mock("./hooks/useBinanceSymbols", () => ({
  useBinanceSymbols: () => ["BTCUSDT", "ETHUSDT"],
}));

jest.mock("./hooks/useBinanceWS", () => ({
  useBinanceWS: () => ({
    prices: {
      BTCUSDT: { c: "30000", b: "29950", a: "30050", P: "0.5" },
      ETHUSDT: { c: "2000", b: "1995", a: "2005", P: "-0.3" },
    },
  }),
}));

jest.mock("./context/ListsContext", () => ({
  useLists: () => ({
    lists: { MyList: ["BTCUSDT"] },
    currentList: "MyList",
    setCurrentList: jest.fn(),
    addSymbolsToCurrentList: jest.fn(),
    createNewList: jest.fn(),
  }),
  ListsProvider: ({ children }: any) => <>{children}</>,
}));

test("Renderiza LeftPanel e RightPanel sem erros", () => {
  render(<App />);

  // Seleciona os containers pelo data-testid
  const leftPanel = screen.getByTestId("left-panel");
  const rightPanel = screen.getByTestId("right-panel");

  // Verifica elementos dentro do LeftPanel
  expect(within(leftPanel).getByPlaceholderText("Search")).toBeInTheDocument();
  expect(within(leftPanel).getByText("Symbol")).toBeInTheDocument();
  expect(within(leftPanel).getByText("BTCUSDT")).toBeInTheDocument();

  // Verifica elementos dentro do RightPanel
  expect(within(rightPanel).getByText("Symbol")).toBeInTheDocument();
  expect(within(rightPanel).getByText("Last Price")).toBeInTheDocument();
  expect(within(rightPanel).getByText("Bid Price")).toBeInTheDocument();
  expect(within(rightPanel).getByText("BTCUSDT")).toBeInTheDocument();
});
