import { setupServer } from "msw/node"
import { http, HttpResponse } from "msw"

const exchangeInfoMock = {
  symbols: [
    {
      symbol: "ETHBTC",
      status: "TRADING",
      baseAsset: "ETH",
      quoteAsset: "BTC",
    },
    {
      symbol: "LTCBTC",
      status: "TRADING",
      baseAsset: "LTC",
      quoteAsset: "BTC",
    },
    {
      symbol: "BNBBTC",
      status: "TRADING",
      baseAsset: "BNB",
      quoteAsset: "BTC",
    },
  ],
}

export const server = setupServer(
  http.get("https://api.binance.com/api/v3/exchangeInfo", () => {
    return HttpResponse.json(exchangeInfoMock)
  })
)
