import {
  IsByteLength,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
} from 'class-validator';

// Données reçues pour envoyer un message
export class CreateMessageDTO {
  @IsPositive({ message: 'rental_id doit être positif' })
  @IsInt({ message: 'rental_id doit être un nombre entier' })
  rental_id!: number;

  // Envoyé par le front, mais l'auteur est toujours lu dans le token
  @IsOptional()
  @IsInt({ message: 'user_id doit être un nombre entier' })
  user_id?: number;

  // Une colonne TEXT de MySQL est limitée à 65 535 octets
  @IsByteLength(0, 65535, { message: 'Le message est trop long' })
  @IsString({ message: 'Le message doit être un texte' })
  @IsNotEmpty({ message: 'Le message est obligatoire' })
  message!: string;
}
