import { Axios } from "axios";
import { ExchangeInfoModel } from "../types/exchange-info-model";

export class BinanceApiService {
  public api: Axios;

  constructor() {
    this.api = new Axios({
      baseURL: "https://api.binance.com/api/v3",
      timeout: 5000,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });
  }

  async getExchangeInfo(): Promise<ExchangeInfoModel> {
    try {
      const response = await this.api.get("/exchangeInfo");
      return JSON.parse(response.data);
    } catch (error) {
      console.error("Error fetching exchange info:", error);
      throw error;
    }
  }
}
