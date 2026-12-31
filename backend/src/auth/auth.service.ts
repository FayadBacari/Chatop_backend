import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDTO } from './dto/login.dto';
import { RegisterDTO } from './dto/register.dto';
import { TokenDTO } from './dto/token.dto';
import { UserDTO } from '../users/dto/user.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  async register(data: RegisterDTO) {
    const existingUser = await this.prisma.uSERS.findUnique({
      where: { email: data.email },
    });
    if (existingUser) {
      throw new BadRequestException('Email already exists');
    }

    // Le mot de passe est chiffré avant d'être enregistré
    const password = await bcrypt.hash(data.password, 10);

    const user = await this.prisma.uSERS.create({
      data: { name: data.name, email: data.email, password },
    });

    return this.createToken(user.id, user.email);
  }

  async login(data: LoginDTO) {
    const user = await this.prisma.uSERS.findUnique({
      where: { email: data.email },
    });
    if (!user || !(await bcrypt.compare(data.password, user.password))) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.createToken(user.id, user.email);
  }

  async getMe(id: number): Promise<UserDTO> {
    // On ne sélectionne pas le mot de passe
    const user = await this.prisma.uSERS.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        created_at: true,
        updated_at: true,
      },
    });
    if (!user) {
      throw new UnauthorizedException('Unauthorized');
    }

    return user;
  }

  private createToken(id: number, email: string): TokenDTO {
    return { token: this.jwt.sign({ sub: id, email }) };
  }
}
