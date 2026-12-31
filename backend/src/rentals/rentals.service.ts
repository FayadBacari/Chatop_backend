import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRentalDTO } from './dto/create-rental.dto';
import { RentalDTO } from './dto/rental.dto';
import { UpdateRentalDTO } from './dto/update-rental.dto';
import { savePicture } from './picture';

// USERS c'est le propriétaire de la location, on prend juste son id et son nom
const withOwner = {
  USERS: { select: { id: true, name: true } },
} satisfies Prisma.RENTALSInclude;

type RentalWithOwner = Prisma.RENTALSGetPayload<{ include: typeof withOwner }>;

@Injectable()
export class RentalsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<{ rentals: RentalDTO[] }> {
    const rentals = await this.prisma.rENTALS.findMany({ include: withOwner });

    return { rentals: rentals.map((rental) => this.toDTO(rental)) };
  }

  async findOne(id: number): Promise<RentalDTO> {
    const rental = await this.prisma.rENTALS.findUnique({
      where: { id },
      include: withOwner,
    });
    if (!rental) {
      throw new NotFoundException('Rental not found');
    }

    return this.toDTO(rental);
  }

  async create(
    data: CreateRentalDTO,
    ownerId: number,
    file?: Express.Multer.File,
  ) {
    if (!file) {
      throw new BadRequestException('La photo est obligatoire');
    }

    const picture = await savePicture(file);

    await this.prisma.rENTALS.create({
      data: {
        name: data.name,
        surface: data.surface,
        price: data.price,
        description: data.description,
        picture,
        owner_id: ownerId,
      },
    });

    return { message: 'Rental created!' };
  }

  async update(
    id: number,
    data: UpdateRentalDTO,
    userId: number,
    file?: Express.Multer.File,
  ) {
    const rental = await this.findOne(id);
    if (rental.owner.id !== userId) {
      throw new ForbiddenException('Seul le propriétaire peut modifier');
    }

    const picture = file ? await savePicture(file) : undefined;

    // Si un champ est undefined, Prisma il le modifie pas
    await this.prisma.rENTALS.update({
      where: { id },
      data: {
        name: data.name ?? undefined,
        surface: data.surface ?? undefined,
        price: data.price ?? undefined,
        description: data.description ?? undefined,
        picture,
        updated_at: new Date(),
      },
    });

    return { message: 'Rental updated!' };
  }

  private toDTO(rental: RentalWithOwner): RentalDTO {
    return {
      id: rental.id,
      name: rental.name,
      surface: Number(rental.surface),
      price: Number(rental.price),
      picture: rental.picture,
      description: rental.description,
      owner: rental.USERS,
      created_at: rental.created_at,
      updated_at: rental.updated_at,
    };
  }
}
