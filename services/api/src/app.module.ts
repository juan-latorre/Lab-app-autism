import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HealthModule } from './health/health.module';
import { PredictionModule } from './prediction/prediction.module';
import { SensorSamplesModule } from './sensor-samples/sensor-samples.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    HealthModule,
    SensorSamplesModule,
    PredictionModule,
  ],
})
export class AppModule {}
