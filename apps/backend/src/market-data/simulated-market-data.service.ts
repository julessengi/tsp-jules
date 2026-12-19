import { BadRequestException, Injectable } from '@nestjs/common';
import {
  SIMULATED_INSTRUMENTS,
  type MarketCandle,
  type MarketEvent,
  type MarketTick,
  type SimulatedInstrument,
  type SimulationReplay,
} from './market-data.types';

const replayTimes = [
  '2026-11-10T09:00:00.000Z',
  '2026-11-10T09:00:10.000Z',
  '2026-11-10T09:00:20.000Z',
  '2026-11-10T09:00:30.000Z',
  '2026-11-10T09:00:40.000Z',
  '2026-11-10T09:01:00.000Z',
] as const;

const eurUsdCandles: readonly Omit<MarketCandle, 'instrument'>[] = [
  { timeframe: '1m', open: 1.1600, high: 1.1608, low: 1.1597, close: 1.1605, volume: null, timestamp: replayTimes[0] },
  { timeframe: '1m', open: 1.1605, high: 1.1610, low: 1.1601, close: 1.1607, volume: null, timestamp: replayTimes[5] },
];

const gbpUsdCandles: readonly Omit<MarketCandle, 'instrument'>[] = [
  { timeframe: '1m', open: 1.3100, high: 1.3107, low: 1.3098, close: 1.3103, volume: null, timestamp: replayTimes[0] },
  { timeframe: '1m', open: 1.3103, high: 1.3106, low: 1.3099, close: 1.3101, volume: null, timestamp: replayTimes[5] },
];

@Injectable()
export class SimulatedMarketDataService {
  instruments(): { mode: 'SIMULATION'; source: 'SIMULATOR'; instruments: readonly SimulatedInstrument[] } {
    return { mode: 'SIMULATION', source: 'SIMULATOR', instruments: SIMULATED_INSTRUMENTS };
  }

  replay(instrumentInput: string): SimulationReplay {
    const instrument = this.parseInstrument(instrumentInput);
    const basePrice = instrument === 'EURUSD' ? 1.1600 : 1.3100;
    const deltas = [0, 0.0002, -0.0001, 0.0004, 0.0005];
    const ticks: MarketTick[] = deltas.map((delta, index) => {
      const mid = basePrice + delta;
      return {
        instrument,
        price: Number(mid.toFixed(5)),
        bid: Number((mid - 0.0001).toFixed(5)),
        ask: Number((mid + 0.0001).toFixed(5)),
        timestamp: replayTimes[index],
      };
    });

    const tickEvents: Array<MarketEvent<MarketTick>> = ticks.map((payload, index) => ({
      eventId: `sim-${instrument.toLowerCase()}-tick-${index + 1}`,
      eventType: 'MarketDataReceived',
      timestamp: payload.timestamp,
      source: 'SIMULATOR',
      version: '1.0',
      sequence: index + 1,
      correlationId: `sim-${instrument.toLowerCase()}-replay-v1`,
      payload,
    }));

    const sourceCandles = instrument === 'EURUSD' ? eurUsdCandles : gbpUsdCandles;
    const candleEvents: Array<MarketEvent<MarketCandle>> = sourceCandles.map((candle, index) => ({
      eventId: `sim-${instrument.toLowerCase()}-candle-${index + 1}`,
      eventType: 'CandleClosed',
      timestamp: candle.timestamp,
      source: 'SIMULATOR',
      version: '1.0',
      sequence: ticks.length + index + 1,
      correlationId: `sim-${instrument.toLowerCase()}-replay-v1`,
      payload: { ...candle, instrument },
    }));

    const events = [...tickEvents, ...candleEvents]
      .sort((left, right) => left.timestamp.localeCompare(right.timestamp) || left.sequence - right.sequence)
      .map((event, index) => ({ ...event, sequence: index + 1 }));

    return {
      replayId: `sim-${instrument.toLowerCase()}-replay-v1`,
      mode: 'SIMULATION',
      source: 'SIMULATOR',
      instrument,
      events,
    };
  }

  private parseInstrument(value: string): SimulatedInstrument {
    if (!SIMULATED_INSTRUMENTS.includes(value as SimulatedInstrument)) {
      throw new BadRequestException(`Unsupported simulated instrument: ${value}`);
    }
    return value as SimulatedInstrument;
  }
}






