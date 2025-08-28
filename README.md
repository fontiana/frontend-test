## Implemented

- Fetch and list symbols from `GET https://api.binance.com/api/v3/exchangeInfo`
- Search by symbol/base/quote
- Client-side pagination (10, 25, 50, 100)
- Add symbols to a persistent watchlist (localStorage)
- Real-time updates for selected symbols: last price (`c`), best bid (`b`), best ask (`a`), price change percent (`P`)
- WebSocket connection using combined streams, one stream per selected symbol
- Responsive layout from mobile to desktop
- Light/Dark theme with toggle and persistence
- TypeScript and functional React components

## Architecture

- `SymbolsContext`: manages the watchlist and persists it in `localStorage`
- `TickerContext`: opens the WebSocket, normalizes incoming messages (combined stream or raw 24h ticker) and stores a map of latest quotes per symbol
- Components:
  - `ExchangeInfoList`: symbols list, search, pagination, add to watchlist
  - `Watchlist`: chips with remove and clear actions, stable header height
  - `TickerTable`: real-time prices table
  - `ThemeToggle`: theme switch with persistence

## Tech Stack

- React + Vite
- TypeScript
- Tailwind CSS v4
- Vitest + Testing Library

## Tests

- Unit tests covering contexts and UI behavior
- Mocked `fetch` and mocked `WebSocket`
- Example: updates map on 24h ticker message and renders updated values