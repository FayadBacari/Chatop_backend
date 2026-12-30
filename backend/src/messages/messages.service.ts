import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMessageDTO } from './dto/create-message.dto';

@Injectable()
export class MessagesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateMessageDTO, userId: number) {
    const rental = await this.prisma.rENTALS.findUnique({
      where: { id: data.rental_id },
    });
    if (!rental) {
      throw new NotFoundException('Rental not found');
    }

    await this.prisma.mESSAGES.create({
      data: {
        rental_id: data.rental_id,
        user_id: userId,
        message: data.message,
      },
    });

    return { message: 'Message sent!' };
  }
}
