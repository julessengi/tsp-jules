import { Module } from '@nestjs/common';
import { DerivMarketDataAdapter, DERIV_SOCKET_FACTORY } from './deriv-market-data.adapter';
import { MarketDataController } from './market-data.controller';
import { SimulatedMarketDataService } from './simulated-market-data.service';

const derivSocketFactory = (url: string) => {
  const WebSocketConstructor = (globalThis as typeof globalThis & {
    WebSocket: new (socketUrl: string) => unknown;
  }).WebSocket;
  if (!WebSocketConstructor) {
    throw new Error('This Node.js runtime does not provide the WebSocket API.');
  }
  return new WebSocketConstructor(url) as never;
};

@Module({
  controllers: [MarketDataController],
  providers: [
    SimulatedMarketDataService,
    DerivMarketDataAdapter,
    { provide: DERIV_SOCKET_FACTORY, useValue: derivSocketFactory },
  ],
  exports: [SimulatedMarketDataService, DerivMarketDataAdapter],
})
export class MarketDataModule {}

