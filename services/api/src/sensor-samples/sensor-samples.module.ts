import { Module } from '@nestjs/common';
import { SensorSamplesController } from './sensor-samples.controller';

@Module({
  controllers: [SensorSamplesController],
})
export class SensorSamplesModule {}
