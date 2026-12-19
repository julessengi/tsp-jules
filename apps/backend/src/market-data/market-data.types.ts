export const SIMULATED_INSTRUMENTS = ['EURUSD', 'GBPUSD'] as const;

export type SimulatedInstrument = (typeof SIMULATED_INSTRUMENTS)[number];
export type MarketInstrument = SimulatedInstrument;
export type MarketEventType = 'MarketDataReceived' | 'CandleClosed';
export type MarketDataSource = 'SIMULATOR' | 'DERIV';

export interface MarketEvent<TPayload> {
  eventId: string;
  eventType: MarketEventType;
  timestamp: string;
  source: MarketDataSource;
  version: '1.0';
  sequence: number;
  correlationId: string;
  payload: TPayload;
}

export interface MarketTick {
  instrument: MarketInstrument;
  price: number;
  bid?: number | null;
  ask?: number | null;
  timestamp: string;
}

export interface MarketCandle {
  instrument: MarketInstrument;
  timeframe: '1m';
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number | null;
  timestamp: string;
}

export interface SimulationReplay {
  replayId: string;
  mode: 'SIMULATION';
  source: 'SIMULATOR';
  instrument: SimulatedInstrument;
  events: Array<MarketEvent<MarketTick | MarketCandle>>;
}
