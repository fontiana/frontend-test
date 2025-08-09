export interface RateLimit {
  rateLimitType: "REQUEST_WEIGHT" | "ORDERS" | "RAW_REQUESTS";
  interval: "SECOND" | "MINUTE" | "DAY";
  intervalNum: number;
  limit: number;
}

export interface FilterPrice {
  filterType: "PRICE_FILTER";
  minPrice: string;
  maxPrice: string;
  tickSize: string;
}

export interface FilterLotSize {
  filterType: "LOT_SIZE";
  minQty: string;
  maxQty: string;
  stepSize: string;
}

export interface FilterIcebergParts {
  filterType: "ICEBERG_PARTS";
  limit: number;
}

export interface FilterMarketLotSize {
  filterType: "MARKET_LOT_SIZE";
  minQty: string;
  maxQty: string;
  stepSize: string;
}

export interface FilterTrailingDelta {
  filterType: "TRAILING_DELTA";
  minTrailingAboveDelta: number;
  maxTrailingAboveDelta: number;
  minTrailingBelowDelta: number;
  maxTrailingBelowDelta: number;
}

export interface FilterPercentPriceBySide {
  filterType: "PERCENT_PRICE_BY_SIDE";
  bidMultiplierUp: string;
  bidMultiplierDown: string;
  askMultiplierUp: string;
  askMultiplierDown: string;
  avgPriceMins: number;
}

export interface FilterNotional {
  filterType: "NOTIONAL";
  minNotional: string;
  applyMinToMarket: boolean;
  maxNotional: string;
  applyMaxToMarket: boolean;
  avgPriceMins: number;
}

export interface FilterMaxNumOrders {
  filterType: "MAX_NUM_ORDERS";
  maxNumOrders: number;
}

export interface FilterMaxNumAlgoOrders {
  filterType: "MAX_NUM_ALGO_ORDERS";
  maxNumAlgoOrders: number;
}

export type SymbolFilter =
  | FilterPrice
  | FilterLotSize
  | FilterIcebergParts
  | FilterMarketLotSize
  | FilterTrailingDelta
  | FilterPercentPriceBySide
  | FilterNotional
  | FilterMaxNumOrders
  | FilterMaxNumAlgoOrders;

export interface Symbol {
  symbol: string;
  status: string;
  baseAsset: string;
  baseAssetPrecision: number;
  quoteAsset: string;
  quotePrecision: number;
  quoteAssetPrecision: number;
  baseCommissionPrecision: number;
  quoteCommissionPrecision: number;
  orderTypes: string[];
  icebergAllowed: boolean;
  ocoAllowed: boolean;
  otoAllowed: boolean;
  quoteOrderQtyMarketAllowed: boolean;
  allowTrailingStop: boolean;
  cancelReplaceAllowed: boolean;
  amendAllowed: boolean;
  isSpotTradingAllowed: boolean;
  isMarginTradingAllowed: boolean;
  filters: SymbolFilter[];
  permissions: string[];
  permissionSets: string[][];
  defaultSelfTradePreventionMode: string;
  allowedSelfTradePreventionModes: string[];
}

export interface ExchangeInfo {
  timezone: string;
  serverTime: number;
  rateLimits: RateLimit[];
  exchangeFilters: string[];
  symbols: Symbol[];
}
