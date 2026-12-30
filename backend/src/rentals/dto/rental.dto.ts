export class RentalDTO {
  id!: number;
  name!: string;
  surface!: number;
  price!: number;
  picture!: string | null;
  description!: string;
  owner!: { id: number; name: string };
  created_at!: Date | null;
  updated_at!: Date | null;
}
