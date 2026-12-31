import { Type } from 'class-transformer';
import {
  IsByteLength,
  IsNotEmpty,
  IsNumber,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

// Données reçues pour créer une location (la photo est envoyée à part)
export class CreateRentalDTO {
  @MaxLength(255, { message: 'Le nom est trop long' })
  @IsString({ message: 'Le nom doit être un texte' })
  @IsNotEmpty({ message: 'Le nom est obligatoire' })
  name!: string;

  // Le formulaire envoie du texte : on le convertit en nombre
  @Type(() => Number)
  @Max(99999999, { message: 'La surface est trop grande' })
  @Min(1, { message: 'La surface doit être positive' })
  @IsNumber({}, { message: 'La surface doit être un nombre' })
  surface!: number;

  @Type(() => Number)
  @Max(99999999, { message: 'Le prix est trop grand' })
  @Min(1, { message: 'Le prix doit être positif' })
  @IsNumber({}, { message: 'Le prix doit être un nombre' })
  price!: number;

  // Une colonne TEXT de MySQL est limitée à 65 535 octets
  @IsByteLength(0, 65535, { message: 'La description est trop longue' })
  @IsString({ message: 'La description doit être un texte' })
  @IsNotEmpty({ message: 'La description est obligatoire' })
  description!: string;
}
