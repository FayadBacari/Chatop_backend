import { Type } from 'class-transformer';
import {
  IsByteLength,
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
  @MaxLength(255, { message: 'Le nom est trop long' })
  @IsString({ message: 'Le nom doit être un texte' })
  @IsNotEmpty({ message: 'Le nom est obligatoire' })
  name?: string;

  @IsOptional()
  @Type(() => Number)
  @Max(99999999, { message: 'La surface est trop grande' })
  @Min(1, { message: 'La surface doit être positive' })
  @IsNumber({}, { message: 'La surface doit être un nombre' })
  surface?: number;

  @IsOptional()
  @Type(() => Number)
  @Max(99999999, { message: 'Le prix est trop grand' })
  @Min(1, { message: 'Le prix doit être positif' })
  @IsNumber({}, { message: 'Le prix doit être un nombre' })
  price?: number;

  @IsOptional()
  // Une colonne TEXT de MySQL est limitée à 65 535 octets
  @IsByteLength(0, 65535, { message: 'La description est trop longue' })
  @IsString({ message: 'La description doit être un texte' })
  @IsNotEmpty({ message: 'La description est obligatoire' })
  description?: string;
}
