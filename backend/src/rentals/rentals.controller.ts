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
import { CreateRentalDTO } from './dto/create-rental.dto';
import { UpdateRentalDTO } from './dto/update-rental.dto';
import { pictureOptions } from './picture';
import { RentalsService } from './rentals.service';

@Controller('rentals')
export class RentalsController {
  constructor(private readonly rentalsService: RentalsService) {}

  @Get()
  findAll() {
    return this.rentalsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.rentalsService.findOne(id);
  }

  @Post()
  @UseInterceptors(FileInterceptor('picture', pictureOptions))
  create(
    @Body() data: CreateRentalDTO,
    @Request() request: { user: { sub: number } },
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return this.rentalsService.create(data, request.user.sub, file);
  }

  @Put(':id')
  @UseInterceptors(FileInterceptor('picture', pictureOptions))
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateRentalDTO,
    @Request() request: { user: { sub: number } },
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return this.rentalsService.update(id, data, request.user.sub, file);
  }
}
