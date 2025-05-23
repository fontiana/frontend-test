import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as SymbolContext from "@/context/SymbolContext";
import SymbolTable from "@/components/SymbolTable";
import { within } from "@testing-library/react";

describe("SymbolTable component", () => {
  const mockUpdateTicker = jest.fn();

  const symbols = ["BTCUSDT", "ETHUSDT"];
  const tickers = {
    BTCUSDT: {
      lastPrice: "30000",
      bestBid: "29950",
      bestAsk: "30010",
      priceChangePercent: "2.5",
    },
    ETHUSDT: {
      lastPrice: "2000",
      bestBid: "1995",
      bestAsk: "2005",
      priceChangePercent: "-1.2",
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();

    jest.spyOn(SymbolContext, "useSymbolContext").mockReturnValue({
      symbols,
      tickers,
      updateTicker: mockUpdateTicker,
    });

    global.WebSocket = jest.fn(() => ({
      onmessage: null,
      close: jest.fn(),
      send: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    })) as any;
  });

  it("should render table headers and symbol rows with ticker data", () => {
    render(<SymbolTable />);

    const table = screen.getByRole("table");
    symbols.forEach((symbol) => {
      // Verifica na tabela especificamente
      expect(within(table).getByText(symbol)).toBeInTheDocument();

      expect(
        within(table).getByText(tickers[symbol].lastPrice)
      ).toBeInTheDocument();
      expect(
        within(table).getByText(tickers[symbol].bestBid)
      ).toBeInTheDocument();
      expect(
        within(table).getByText(tickers[symbol].bestAsk)
      ).toBeInTheDocument();
      expect(
        within(table).getByText(tickers[symbol].priceChangePercent + "%")
      ).toBeInTheDocument();
    });
  });

  it("should create a WebSocket and handle incoming messages", async () => {
    let wsOnMessageCallback: ((event: any) => void) | null = null;
    const closeMock = jest.fn();

    (global.WebSocket as jest.Mock).mockImplementation(() => ({
      onmessage: null,
      close: closeMock,
    }));

    render(<SymbolTable />);

    const wsInstance = (global.WebSocket as jest.Mock).mock.results[0].value;
    wsOnMessageCallback = wsInstance.onmessage;

    const fakeEvent = {
      data: JSON.stringify({
        data: {
          s: "BTCUSDT",
          c: "31000",
          b: "30950",
          a: "31010",
          P: "3.1",
        },
      }),
    };

    if (wsOnMessageCallback) {
      wsOnMessageCallback(fakeEvent);
    }

    await waitFor(() => {
      expect(mockUpdateTicker).toHaveBeenCalledWith({
        symbol: "BTCUSDT",
        lastPrice: "31000",
        bestBid: "30950",
        bestAsk: "31010",
        priceChangePercent: "3.1",
      });
    });

    const { unmount } = render(<SymbolTable />);
    unmount();

    expect(closeMock).toHaveBeenCalled();
  });

  it("should render select options for each symbol", () => {
    render(<SymbolTable />);
    symbols.forEach((symbol) => {
      expect(screen.getByRole("option", { name: symbol })).toBeInTheDocument();
    });
  });
});
