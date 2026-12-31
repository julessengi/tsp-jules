# Gate 2 — Market data foundation

## Purpose

Build a provider-neutral market-data boundary before adding external feeds. This increment is simulation-first and read-only: it does not request account credentials or submit orders.

## Canonical contract

The first backend contract is in `apps/backend/src/market-data/market-data.types.ts`:

- every event has a stable event ID, UTC timestamp, source, schema version, sequence, and correlation ID;
- `MarketDataReceived` carries a price tick; optional bid/ask fields are only included when a source actually supplies them;
- `CandleClosed` carries OHLC values and optional volume (`null` when unavailable);
- provider-specific payloads stay inside provider adapters.

The fixed simulator supports `EURUSD` and `GBPUSD`. Repeated replay requests return a stable chronological sequence, clearly marked `SIMULATION` / `SIMULATOR`.

## API

- `GET /api/v1/market-data/instruments` — simulated instrument catalog.
- `GET /api/v1/market-data/simulation/replay?instrument=EURUSD` — fixed tick/candle replay.
- `GET /api/v1/market-data/deriv/history?instrument=EURUSD&count=100` — bounded read-only history from Deriv public WebSocket (`count` 1–1000).

Unknown instruments and invalid counts return HTTP 400. Provider/network errors are returned as HTTP 502 without leaking provider payloads. Deriv history is mapped from its price/epoch arrays; no synthetic bid/ask spread is inferred.

## Provider choice: Deriv first

Deriv is the first adapter because its official market-data WebSocket supports public, unauthenticated active-symbol, tick-stream, and historical-tick requests. The initial integration is deliberately narrower: `ticks_history` over the public endpoint, with no account authorization or trading messages. Instruments are explicitly mapped (`EURUSD` → `frxEURUSD`, `GBPUSD` → `frxGBPUSD`).

The adapter has a 10-second request timeout, caps history at 1000 ticks, validates numeric prices and monotonic UTC timestamps, and closes its WebSocket after receiving the requested history. Provider endpoints and symbol codes should be checked against Deriv's current active-symbol response before treating them as stable production configuration.

## Boundaries

- No account token, OTP, demo account or real account is used.
- No `proposal`, `buy`, `sell`, account, portfolio or order API is called.
- No broker order, account mutation, or live execution path is in scope.
- Provider credentials, if a later provider requires them, belong in a secret store and must never appear in logs or responses.
- Historical ticks are external market data, not a performance claim or trading recommendation.

## Validation in this increment

Unit tests cover deterministic simulator replay, chronological sequence, unsupported instruments, provider response mapping, missing bid/ask, malformed arrays, invalid prices, and out-of-order timestamps. These tests do not require external network access.

## Next increments

1. Run the new unit tests and backend typecheck/build.
2. Validate the read-only Deriv history endpoint against the public service and verify the mapped timestamps/instrument against `active_symbols`.
3. Add the live tick subscription with reconnect/backoff, freshness, duplicate handling and provider health reporting.
4. Decide retention and volume requirements before persisting market data.
5. Review TradingView and MT5 adapters separately before adding them.
