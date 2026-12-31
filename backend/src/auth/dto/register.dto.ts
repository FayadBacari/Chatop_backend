import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

// Ce qu'on reçoit pour créer un compte
export class RegisterDTO {
  @MaxLength(255, { message: 'Le nom est trop long' })
  @IsString({ message: 'Le nom doit être un texte' })
  @IsNotEmpty({ message: 'Le nom est obligatoire' })
  name!: string;

  @MaxLength(255, { message: "L'email est trop long" })
  @IsEmail({}, { message: "L'email n'est pas valide" })
  email!: string;

  @IsString({ message: 'Le mot de passe doit être un texte' })
  @MinLength(8, {
    message: 'Le mot de passe doit contenir au moins 8 caractères',
  })
  password!: string;
}
