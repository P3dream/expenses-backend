import { IsString, IsNumber, IsOptional, IsDateString, IsInt } from 'class-validator';

export class UpsertExpenseDto {
  @IsOptional()
  @IsString()
  id?: string;

  @IsString()
  description: string;

  @IsNumber()
  amount: number;

  @IsString()
  category: string;

  @IsDateString()
  date: string;

  @IsOptional()
  @IsString()
  notes?: string;
}
