import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

// Données reçues pour créer un compte
export class RegisterDTO {
  @IsString({ message: 'Le nom doit être un texte' })
  @IsNotEmpty({ message: 'Le nom est obligatoire' })
  name!: string;

  @IsEmail({}, { message: "L'email n'est pas valide" })
  email!: string;

  @IsString({ message: 'Le mot de passe doit être un texte' })
  @MinLength(8, {
    message: 'Le mot de passe doit contenir au moins 8 caractères',
  })
  password!: string;
}
