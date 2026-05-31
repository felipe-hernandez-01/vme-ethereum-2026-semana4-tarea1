import { Module } from '@nestjs/common';
import { BlockchainController } from './app.blockchaincontroller';
import { BlockchainAdapterService } from './app.blockchainadapterservice';
import {ConfigModule} from "@nestjs/config";

@Module({
  imports: [ConfigModule.forRoot()],
  controllers: [BlockchainController],
  providers: [BlockchainAdapterService],
})
export class AppModule {}
