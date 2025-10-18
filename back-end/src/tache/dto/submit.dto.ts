import { IsNotEmpty, IsInt } from 'class-validator';

export class SoumissionTacheDto {
  @IsInt()
  idTache: number;

  @IsInt()
  idEmployee: number;
}
