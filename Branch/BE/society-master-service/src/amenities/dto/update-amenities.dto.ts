import { PartialType } from '@nestjs/mapped-types';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsUUID } from 'class-validator';
import { CreateAmenityDto } from './create-amenities.dto';



export class UpdateAmenityDto extends PartialType(CreateAmenityDto) {

  @ApiPropertyOptional({
    description: 'User who updated the amenity',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @IsUUID()
  updatedBy: string;
}
