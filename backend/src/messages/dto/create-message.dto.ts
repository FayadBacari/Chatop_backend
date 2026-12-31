import {
  IsByteLength,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
} from 'class-validator';

// Ce qu'on reçoit pour envoyer un message
export class CreateMessageDTO {
  @IsPositive({ message: 'rental_id doit être positif' })
  @IsInt({ message: 'rental_id doit être un nombre entier' })
  rental_id!: number;

  // Le front envoie user_id mais nous on prend celui du token
  @IsOptional()
  @IsInt({ message: 'user_id doit être un nombre entier' })
  user_id?: number;

  // Le type TEXT de MySQL prend pas plus de 65535 octets
  @IsByteLength(0, 65535, { message: 'Le message est trop long' })
  @IsString({ message: 'Le message doit être un texte' })
  @IsNotEmpty({ message: 'Le message est obligatoire' })
  message!: string;
}
