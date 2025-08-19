import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import RightPanel from "./index";

jest.mock("../../utils/format", () => ({
  fmt: { format: (n: number) => n.toString() },
  fmtPct: { format: (n: number) => n.toString() },
}));

describe("RightPanel component", () => {
  const mockSetCurrentList = jest.fn();
  const mockCreateNewList = jest.fn();

  const lists = {
    MyList: ["BTCUSDT", "ETHUSDT"],
    OtherList: ["BNBUSDT"]
  };

  const symbolsData = {
    BTCUSDT: { s: "BTCUSDT", c: "30000", b: "29950", a: "30050", P: "0.5" },
    ETHUSDT: { s: "ETHUSDT", c: "2000", b: "1995", a: "2005", P: "-0.3" },
    BNBUSDT: { s: "BNBUSDT", c: "400", b: "395", a: "405", P: "1.2" }
  };

  beforeEach(() => {
    mockSetCurrentList.mockClear();
    mockCreateNewList.mockClear();
  });

  test("renderiza e mostra elementos básicos", () => {
    render(
      <RightPanel
        currentList="MyList"
        lists={lists}
        setCurrentList={mockSetCurrentList}
        createNewList={mockCreateNewList}
        symbolsData={symbolsData}
      />
    );

    // Verifica se o painel está presente
    const panel = screen.getByTestId("right-panel");
    expect(panel).toBeInTheDocument();

    // Cabeçalho da tabela
    expect(screen.getByText("Symbol")).toBeInTheDocument();
    expect(screen.getByText("Last Price")).toBeInTheDocument();
    expect(screen.getByText("Bid Price")).toBeInTheDocument();

    // Símbolos da lista atual
    expect(screen.getByText("BTCUSDT")).toBeInTheDocument();
    expect(screen.getByText("ETHUSDT")).toBeInTheDocument();
  });

  test("botão de criar nova lista chama a função", async () => {
    render(
      <RightPanel
        currentList="MyList"
        lists={lists}
        setCurrentList={mockSetCurrentList}
        createNewList={mockCreateNewList}
        symbolsData={symbolsData}
      />
    );

    const button = screen.getByRole("button");
    await userEvent.click(button);

    expect(mockCreateNewList).toHaveBeenCalledWith("MyList");
  });
});
