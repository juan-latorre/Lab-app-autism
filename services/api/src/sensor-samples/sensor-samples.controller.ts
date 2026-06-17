import { Body, Controller, Post } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateSensorSampleDto } from './dto/create-sensor-sample.dto';

@Controller('sensor-samples')
export class SensorSamplesController {
  @Post()
  create(@Body() dto: CreateSensorSampleDto) {
    return {
      id: randomUUID(),
      ...dto,
      stored: true,
      note: 'Persistencia real pendiente. Este endpoint valida el contrato inicial.',
    };
  }
}
