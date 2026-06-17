import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import { PredictRiskDto } from './dto/predict-risk.dto';

@Injectable()
export class PredictionService {
  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  async predict(dto: PredictRiskDto) {
    const aiServiceUrl = this.configService.get<string>('AI_SERVICE_URL', 'http://localhost:8000');
    const response = await firstValueFrom(this.httpService.post(`${aiServiceUrl}/predict`, dto));
    return response.data;
  }
}
