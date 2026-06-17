import { IsArray, IsISO8601, IsNumber, IsOptional, IsString, Min, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class SensorWindowDto {
  @IsISO8601()
  capturedAt!: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  heartRate?: number;

  @IsOptional()
  @IsNumber()
  hrvRmssd?: number;

  @IsOptional()
  @IsNumber()
  activityLevel?: number;

  @IsOptional()
  @IsNumber()
  vocalIntensity?: number;
}

export class PredictRiskDto {
  @IsString()
  childId!: string;

  @IsOptional()
  @IsString()
  contextLabel?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SensorWindowDto)
  samples!: SensorWindowDto[];
}
