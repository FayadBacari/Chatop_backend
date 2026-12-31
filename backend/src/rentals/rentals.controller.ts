import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Request,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { MessageDTO } from '../common/message.dto';
import { CreateRentalDTO } from './dto/create-rental.dto';
import {
  CreateRentalFormDTO,
  UpdateRentalFormDTO,
} from './dto/rental-form.dto';
import { RentalListDTO } from './dto/rental-list.dto';
import { RentalDTO } from './dto/rental.dto';
import { UpdateRentalDTO } from './dto/update-rental.dto';
import { pictureOptions } from './picture';
import { RentalsService } from './rentals.service';

@ApiTags('Locations')
@ApiBearerAuth()
@ApiUnauthorizedResponse({ type: MessageDTO })
@Controller('rentals')
export class RentalsController {
  constructor(private readonly rentalsService: RentalsService) {}

  @Get()
  @ApiOperation({ summary: 'Lister les locations' })
  findAll(): Promise<RentalListDTO> {
    return this.rentalsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: "Obtenir le détail d'une location" })
  @ApiNotFoundResponse({ type: MessageDTO })
  findOne(@Param('id', ParseIntPipe) id: number): Promise<RentalDTO> {
    return this.rentalsService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Créer une location' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: CreateRentalFormDTO })
  @ApiBadRequestResponse({ type: MessageDTO })
  @UseInterceptors(FileInterceptor('picture', pictureOptions))
  create(
    @Body() data: CreateRentalDTO,
    @Request() request: { user: { sub: number } },
    @UploadedFile() file?: Express.Multer.File,
  ): Promise<MessageDTO> {
    return this.rentalsService.create(data, request.user.sub, file);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Modifier une de ses locations' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: UpdateRentalFormDTO })
  @ApiBadRequestResponse({ type: MessageDTO })
  @ApiForbiddenResponse({ type: MessageDTO })
  @ApiNotFoundResponse({ type: MessageDTO })
  @UseInterceptors(FileInterceptor('picture', pictureOptions))
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateRentalDTO,
    @Request() request: { user: { sub: number } },
    @UploadedFile() file?: Express.Multer.File,
  ): Promise<MessageDTO> {
    return this.rentalsService.update(id, data, request.user.sub, file);
  }
}
