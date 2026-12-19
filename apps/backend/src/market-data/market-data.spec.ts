import { BadRequestException } from '@nestjs/common';
import { describe, expect, it } from 'vitest';
import { mapDerivHistory } from './deriv-market-data.adapter';
import { SimulatedMarketDataService } from './simulated-market-data.service';

describe('Gate 2 market-data contract', () => {
  it('returns a stable, chronological, explicitly simulated replay', () => {
    const service = new SimulatedMarketDataService();
    const first = service.replay('EURUSD');
    const second = service.replay('EURUSD');

    expect(first).toEqual(second);
    expect(first.mode).toBe('SIMULATION');
    expect(first.source).toBe('SIMULATOR');
    expect(first.events.map((event) => event.sequence)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(first.events.map((event) => Date.parse(event.timestamp))).toEqual(
      [...first.events.map((event) => Date.parse(event.timestamp))].sort((a, b) => a - b),
    );
    expect(first.events.every((event) => event.eventId && event.correlationId)).toBe(true);
  });

  it('rejects symbols outside the simulator catalog', () => {
    expect(() => new SimulatedMarketDataService().replay('BTCUSD')).toThrow(BadRequestException);
  });
});

describe('Deriv history normalization', () => {
  const response = {
    msg_type: 'history',
    history: { prices: ['1.085', 1.0851], times: [1_700_000_000, 1_700_000_001] },
  };

  it('maps provider prices and epochs without inventing bid/ask values', () => {
    const events = mapDerivHistory('EURUSD', response);
    expect(events).toHaveLength(2);
    expect(events[0]).toMatchObject({
      eventId: 'deriv-frxEURUSD-1700000000-1',
      eventType: 'MarketDataReceived',
      source: 'DERIV',
      version: '1.0',
      sequence: 1,
      timestamp: '2023-11-14T22:13:20.000Z',
      payload: { instrument: 'EURUSD', price: 1.085, timestamp: '2023-11-14T22:13:20.000Z' },
    });
    expect(events[0].payload).not.toHaveProperty('bid');
    expect(events[0].payload).not.toHaveProperty('ask');
  });

  it('rejects mismatched arrays, non-positive prices and out-of-order timestamps', () => {
    expect(() => mapDerivHistory('EURUSD', { history: { prices: [1], times: [] } })).toThrow(/arrays/);
    expect(() => mapDerivHistory('EURUSD', { history: { prices: [0], times: [1] } })).toThrow(/invalid/);
    expect(() => mapDerivHistory('EURUSD', { history: { prices: [1, 1], times: [2, 1] } })).toThrow(/invalid/);
  });
});

