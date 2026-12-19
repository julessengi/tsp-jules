import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import {
  SIMULATED_INSTRUMENTS,
  type MarketEvent,
  type MarketTick,
  type SimulatedInstrument,
} from './market-data.types';

export const DERIV_SOCKET_FACTORY = Symbol('DERIV_SOCKET_FACTORY');
const DERIV_PUBLIC_WS_URL = 'wss://api.derivws.com/trading/v1/options/ws/public';
const SYMBOL_MAP: Record<SimulatedInstrument, string> = {
  EURUSD: 'frxEURUSD',
  GBPUSD: 'frxGBPUSD',
};

interface DerivSocket {
  onopen: (() => void) | null;
  onmessage: ((event: { data: unknown }) => void) | null;
  onerror: (() => void) | null;
  onclose: (() => void) | null;
  send(data: string): void;
  close(): void;
}

type DerivSocketFactory = (url: string) => DerivSocket;

interface DerivHistoryResponse {
  msg_type?: string;
  req_id?: number;
  error?: { code?: string; message?: string };
  history?: { prices?: unknown[]; times?: unknown[] };
}

export function mapDerivHistory(
  instrument: SimulatedInstrument,
  response: DerivHistoryResponse,
): Array<MarketEvent<MarketTick>> {
  const prices = response.history?.prices;
  const times = response.history?.times;
  if (!Array.isArray(prices) || !Array.isArray(times) || prices.length !== times.length) {
    throw new Error('Deriv history response has invalid price/time arrays.');
  }

  let previousTime = -1;
  return prices.map((rawPrice, index) => {
    const rawTime = times[index];
    const price = typeof rawPrice === 'number' ? rawPrice : Number(rawPrice);
    const epochSeconds = typeof rawTime === 'number' ? rawTime : Number(rawTime);
    if (!Number.isFinite(price) || price <= 0 || !Number.isInteger(epochSeconds) || epochSeconds < previousTime || epochSeconds > 9_999_999_999) {
      throw new Error('Deriv history contains an invalid or unordered tick.');
    }
    previousTime = epochSeconds;
    const timestamp = new Date(epochSeconds * 1000).toISOString();
    const symbol = SYMBOL_MAP[instrument];
    return {
      eventId: `deriv-${symbol}-${epochSeconds}-${index + 1}`,
      eventType: 'MarketDataReceived',
      timestamp,
      source: 'DERIV',
      version: '1.0',
      sequence: index + 1,
      correlationId: `deriv-history-${symbol}-${times[0] ?? 'empty'}-${times[times.length - 1] ?? 'empty'}`,
      payload: { instrument, price, timestamp },
    };
  });
}

@Injectable()
export class DerivMarketDataAdapter {
  constructor(
    @Inject(DERIV_SOCKET_FACTORY) private readonly createSocket: DerivSocketFactory,
  ) {}

  history(instrumentInput: string, count = 100): Promise<Array<MarketEvent<MarketTick>>> {
    const instrument = this.parseInstrument(instrumentInput);
    if (!Number.isInteger(count) || count < 1 || count > 1000) {
      throw new BadRequestException('count must be an integer between 1 and 1000.');
    }

    return new Promise((resolve, reject) => {
      const socket = this.createSocket(DERIV_PUBLIC_WS_URL);
      const timeout = setTimeout(() => finish(new Error('Deriv WebSocket request timed out.')), 10_000);
      let settled = false;
      const finish = (error?: Error, result?: Array<MarketEvent<MarketTick>>) => {
        if (settled) return;
        settled = true;
        clearTimeout(timeout);
        socket.onopen = null;
        socket.onmessage = null;
        socket.onerror = null;
        socket.onclose = null;
        socket.close();
        if (error) reject(error);
        else resolve(result ?? []);
      };

      socket.onerror = () => finish(new Error('Deriv public WebSocket connection failed.'));
      socket.onclose = () => {
        if (!settled) finish(new Error('Deriv public WebSocket closed before returning history.'));
      };
      socket.onopen = () => socket.send(JSON.stringify({
        ticks_history: SYMBOL_MAP[instrument],
        count,
        end: 'latest',
        style: 'ticks',
        req_id: 1,
      }));
      socket.onmessage = (event) => {
        try {
          const response = JSON.parse(String(event.data)) as DerivHistoryResponse;
          if (response.req_id !== 1 && response.msg_type !== 'history' && response.error === undefined) return;
          if (response.error) {
            finish(new Error(`Deriv API error ${response.error.code ?? 'unknown'}: ${response.error.message ?? 'request rejected'}`));
            return;
          }
          if (response.msg_type !== 'history') return;
          finish(undefined, mapDerivHistory(instrument, response));
        } catch (error) {
          finish(error instanceof Error ? error : new Error('Could not parse Deriv history response.'));
        }
      };
    });
  }

  private parseInstrument(value: string): SimulatedInstrument {
    if (!SIMULATED_INSTRUMENTS.includes(value as SimulatedInstrument)) {
      throw new BadRequestException(`Unsupported Deriv instrument: ${value}`);
    }
    return value as SimulatedInstrument;
  }
}

