import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

// Ce qu'on reçoit pour se connecter
export class LoginDTO {
  @IsEmail({}, { message: "L'email n'est pas valide" })
  email!: string;

  @IsString({ message: 'Le mot de passe doit être un texte' })
  @IsNotEmpty({ message: 'Le mot de passe est obligatoire' })
  password!: string;
}
