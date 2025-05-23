import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import * as binanceService from "@/services/binance";
import * as SymbolContext from "@/context/SymbolContext";
import SymbolSelect from "@/components/SymbolSelect";

const mockSymbols = [
  { symbol: "BTCUSDT" },
  { symbol: "ETHUSDT" },
  { symbol: "BNBUSDT" },
];

describe("SymbolSelect component", () => {
  const addSymbolsMock = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    jest
      .spyOn(binanceService, "fetchExchangeInfo")
      .mockResolvedValue(mockSymbols);

    jest.spyOn(SymbolContext, "useSymbolContext").mockReturnValue({
      addSymbols: addSymbolsMock,
    });
  });

  it("should fetch and display symbols", async () => {
    render(<SymbolSelect />);

    for (const sym of mockSymbols) {
      await waitFor(() => {
        expect(screen.getByText(sym.symbol)).toBeInTheDocument();
      });
    }
  });

  it("should filter symbols based on search input", async () => {
    render(<SymbolSelect />);

    await waitFor(() => screen.getByText("BTCUSDT"));

    const input = screen.getByPlaceholderText("Search Symbol");

    fireEvent.change(input, { target: { value: "ETH" } });

    expect(screen.getByText("ETHUSDT")).toBeInTheDocument();

    expect(screen.queryByText("BTCUSDT")).toBeNull();
  });

  it("should select and deselect individual symbols", async () => {
    render(<SymbolSelect />);

    await waitFor(() => screen.getByText("BTCUSDT"));

    const btcCheckbox = screen.getByLabelText("BTCUSDT") as HTMLInputElement;
    const ethCheckbox = screen.getByLabelText("ETHUSDT") as HTMLInputElement;

    expect(btcCheckbox.checked).toBe(false);
    expect(ethCheckbox.checked).toBe(false);

    fireEvent.click(btcCheckbox);
    expect(btcCheckbox.checked).toBe(true);

    fireEvent.click(ethCheckbox);
    expect(ethCheckbox.checked).toBe(true);

    fireEvent.click(btcCheckbox);
    expect(btcCheckbox.checked).toBe(false);
  });

  it("should select and deselect all visible symbols", async () => {
    render(<SymbolSelect />);

    await waitFor(() => screen.getByText("BTCUSDT"));

    const mainCheckbox = screen.getByRole("checkbox", {
      name: /symbol/i,
    }) as HTMLInputElement;

    expect(mainCheckbox.checked).toBe(false);

    fireEvent.click(mainCheckbox);
    expect(mainCheckbox.checked).toBe(true);

    mockSymbols.forEach((sym) => {
      const cb = screen.getByLabelText(sym.symbol) as HTMLInputElement;
      expect(cb.checked).toBe(true);
    });

    fireEvent.click(mainCheckbox);
    expect(mainCheckbox.checked).toBe(false);

    mockSymbols.forEach((sym) => {
      const cb = screen.getByLabelText(sym.symbol) as HTMLInputElement;
      expect(cb.checked).toBe(false);
    });
  });

  it('should call addSymbols with selected symbols when clicking "Add to List" button', async () => {
    render(<SymbolSelect />);

    await waitFor(() => screen.getByText("BTCUSDT"));

    fireEvent.click(screen.getByLabelText("BTCUSDT"));
    fireEvent.click(screen.getByLabelText("ETHUSDT"));

    const btn = screen.getByText("Add to List");
    fireEvent.click(btn);

    expect(addSymbolsMock).toHaveBeenCalledWith(["BTCUSDT", "ETHUSDT"]);
  });
});
