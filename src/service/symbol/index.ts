import { variables } from "../../constants/env-variables";
import { GetAllResponse } from "./types";

export const symbolService = {
  async getAll(): Promise<GetAllResponse> {
    const res = await fetch(`${variables.binance_api_url}/exchangeInfo`);
    return await res.json();
  }
}