import { Body, Controller, Post } from '@nestjs/common';
import { PredictRiskDto } from './dto/predict-risk.dto';
import { PredictionService } from './prediction.service';

@Controller('predictions')
export class PredictionController {
  constructor(private readonly predictionService: PredictionService) {}

  @Post('risk')
  predict(@Body() dto: PredictRiskDto) {
    return this.predictionService.predict(dto);
  }
}
