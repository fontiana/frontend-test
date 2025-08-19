import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LeftPanel from "./index";

describe("LeftPanel component", () => {
  const mockSymbols = ["BTCUSDT", "ETHUSDT", "BNBUSDT"];
  const mockAddSelected = jest.fn();

  beforeEach(() => {
    mockAddSelected.mockClear();
  });

  test("renderiza sem crashar", () => {
    render(<LeftPanel allSymbols={mockSymbols} addSelected={mockAddSelected} />);
    expect(screen.getByPlaceholderText(/search/i)).toBeInTheDocument();
    mockSymbols.forEach((s) => expect(screen.getByText(s)).toBeInTheDocument());
  });

  test("interage com o checkbox e botão", async () => {
    render(<LeftPanel allSymbols={mockSymbols} addSelected={mockAddSelected} />);
    const headerCheckbox = screen.getAllByRole("checkbox")[0];
    const button = screen.getByRole("button", { name: /add to list/i });

    await userEvent.click(headerCheckbox);

    const checkboxes = screen.getAllByRole("checkbox").slice(1); // ignorar header
    checkboxes.forEach((cb) => expect(cb).toBeChecked());

    await userEvent.click(button);
    expect(mockAddSelected).toHaveBeenCalledWith(mockSymbols);
  });

  test("filtra os símbolos com search", async () => {
    render(<LeftPanel allSymbols={mockSymbols} addSelected={mockAddSelected} />);
    const searchInput = screen.getByPlaceholderText(/search/i);

    await userEvent.type(searchInput, "BTC");
    expect(screen.getByText("BTCUSDT")).toBeInTheDocument();
    expect(screen.queryByText("ETHUSDT")).not.toBeInTheDocument();
    expect(screen.queryByText("BNBUSDT")).not.toBeInTheDocument();
  });
});
