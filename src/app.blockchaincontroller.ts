import {Controller, Get, Param, Post} from '@nestjs/common';
import { BlockchainAdapterService } from './app.blockchainadapterservice';

@Controller()
export class BlockchainController {
  constructor(private readonly adapterService: BlockchainAdapterService) {}

  @Get('name')
  async getName(): Promise<string> {
    return this.adapterService.getName();
  }
  @Get('supply')
  async getSupply(): Promise<string> {
    return this.adapterService.getSupply();
  }
  @Get('symbol')
  async getSymbol(): Promise<string> {
    return this.adapterService.getSymbol();
  }
  @Get('balance/:address')
  async getBalance(@Param('address') address: string){
    return this.adapterService.getBalance(address);
  }

  /// Transfiere exactamente 0.001 ETH al address provisto.
  @Post('transfer/:address')
  async transferEth(@Param('address') address: string) {
    return this.adapterService.transferEth(address, 0.001)
  }
}
