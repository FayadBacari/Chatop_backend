import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RentalDTO } from './dto/rental.dto';

@Injectable()
export class RentalsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<{ rentals: RentalDTO[] }> {
    // USERS correspond au propriétaire (owner_id)
    const rentals = await this.prisma.rENTALS.findMany({
      include: { USERS: { select: { id: true, name: true } } },
    });

    return {
      rentals: rentals.map((rental) => ({
        id: rental.id,
        name: rental.name,
        surface: Number(rental.surface),
        price: Number(rental.price),
        picture: rental.picture,
        description: rental.description,
        owner: rental.USERS,
        created_at: rental.created_at,
        updated_at: rental.updated_at,
      })),
    };
  }
}
