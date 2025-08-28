import { describe, it, expect, beforeEach } from "vitest"
import { renderHook, act } from "@testing-library/react"
import { SymbolsProvider, useSymbols } from "../SymbolsContext"

function setup() {
  return renderHook(() => useSymbols(), { wrapper: SymbolsProvider })
}

describe("SymbolsContext", () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it("persistently adds, removes and cleans", () => {
    const { result } = setup()

    act(() => result.current.add("ethbtc"))
    act(() => result.current.add("bnbbtc"))
    expect(result.current.watchlist).toEqual(["ethbtc", "bnbbtc"])
    expect(localStorage.getItem("watchlist")).toContain("bnbbtc")

    act(() => result.current.remove("ethbtc"))
    expect(result.current.watchlist).toEqual(["bnbbtc"])

    act(() => result.current.clear())
    expect(result.current.watchlist).toEqual([])
    expect(localStorage.getItem("watchlist")).toBe("[]")
  })
})
