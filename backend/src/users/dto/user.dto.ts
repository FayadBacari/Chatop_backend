// Ce qu'on retourne pour un utilisateur (jamais le mot de passe)
export class UserDTO {
  id!: number;
  name!: string;
  email!: string;
  created_at!: Date | null;
  updated_at!: Date | null;
}
