import { Type } from 'class-transformer';
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

// Pour une modification, tous les champs sont facultatifs
export class UpdateRentalDTO {
  @IsOptional()
  @IsString({ message: 'Le nom doit être un texte' })
  @IsNotEmpty({ message: 'Le nom est obligatoire' })
  @MaxLength(255, { message: 'Le nom est trop long' })
  name?: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'La surface doit être un nombre' })
  @Min(1, { message: 'La surface doit être positive' })
  @Max(99999999, { message: 'La surface est trop grande' })
  surface?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'Le prix doit être un nombre' })
  @Min(1, { message: 'Le prix doit être positif' })
  @Max(99999999, { message: 'Le prix est trop grand' })
  price?: number;

  @IsOptional()
  @IsString({ message: 'La description doit être un texte' })
  @IsNotEmpty({ message: 'La description est obligatoire' })
  description?: string;
}
