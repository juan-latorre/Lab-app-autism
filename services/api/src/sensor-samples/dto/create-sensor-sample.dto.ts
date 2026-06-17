import { IsISO8601, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateSensorSampleDto {
  @IsString()
  childId!: string;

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

  @IsOptional()
  @IsString()
  contextLabel?: string;
}
