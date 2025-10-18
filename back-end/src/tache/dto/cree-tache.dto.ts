import { IsInt, IsNotEmpty, IsString, IsOptional, IsDateString } from 'class-validator';
import { Type } from 'class-transformer';

export class CreeTacheDto {
  @Type(() => Number)
  @IsInt()
  NumTache: number;

  @IsString()
  @IsNotEmpty()
  NomTache: string;

  @IsString()
  @IsOptional()
  Description?: string;

  @IsString()
  @IsNotEmpty()
  Superviseur: string;

  @IsString()
  @IsNotEmpty()
  Employee: string;

  @IsString()
  @IsNotEmpty()
  Status: string;

  @IsDateString()
  Datedebut: string;

  @IsDateString()
  Datefin: string;
}
