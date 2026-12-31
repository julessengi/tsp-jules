import { BadGatewayException, BadRequestException, Controller, Get, Query, UseGuards } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { DerivMarketDataAdapter } from './deriv-market-data.adapter';
import { SimulatedMarketDataService } from './simulated-market-data.service';
import type { SimulationReplay } from './market-data.types';

@Controller('market-data')
@UseGuards(JwtAuthGuard)
export class MarketDataController {
  constructor(
    private readonly marketData: SimulatedMarketDataService,
    private readonly deriv: DerivMarketDataAdapter,
  ) {}

  @Get('instruments')
  instruments() {
    return this.marketData.instruments();
  }

  @Get('simulation/replay')
  replay(@Query('instrument') instrument = 'EURUSD'): SimulationReplay {
    return this.marketData.replay(instrument);
  }

  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  @Get('deriv/history')
  async derivHistory(
    @Query('instrument') instrument = 'EURUSD',
    @Query('count') countInput = '100',
  ) {
    const count = Number(countInput);
    if (!Number.isInteger(count) || count < 1 || count > 1000) {
      throw new BadRequestException('count must be an integer between 1 and 1000.');
    }
    try {
      return {
        mode: 'SIMULATION' as const,
        provider: 'DERIV' as const,
        instrument,
        events: await this.deriv.history(instrument, count),
      };
    } catch (error) {
      if (error instanceof BadRequestException) throw error;
      throw new BadGatewayException('Market data provider request failed.');
    }
  }
}
