import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CreateRentalDTO } from './create-rental.dto';
import { UpdateRentalDTO } from './update-rental.dto';

// Ces classes décrivent les formulaires pour Swagger (champs + photo)
export class CreateRentalFormDTO extends CreateRentalDTO {
  @ApiProperty({ type: 'string', format: 'binary' })
  picture!: unknown;
}

export class UpdateRentalFormDTO extends UpdateRentalDTO {
  @ApiPropertyOptional({ type: 'string', format: 'binary' })
  picture?: unknown;
}
