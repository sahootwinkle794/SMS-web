import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsInt, Min, IsNotEmpty, IsArray, ArrayNotEmpty } from 'class-validator';

export class CreateAmenityTierCategoryMapDto {
    @ApiProperty({
        description: 'Amenity tier code',
        example: 'CORE',
    })
    @IsString()
    @IsNotEmpty()
    tierCode: string;

    @ApiProperty({
        description: 'List of amenity category codes',
        example: ['SECURE&SAFE', 'PARKING'],
    })
    @IsArray()
    @ArrayNotEmpty()
    @IsString({ each: true })
    categoryCodes: string[];


    @ApiProperty({
        description: 'Display order of category within the tier',
        required: false,
        example: 1,
        default: 0,
    })
    @IsOptional()
    @IsInt()
    @Min(0)
    displayOrder?: number;

    @ApiProperty({
        description: 'Status of the mapping (1 = active, 2 = inactive)',
        required: false,
        example: 1,
        default: 1,
    })
    @IsOptional()
    @IsInt()
    status?: number;
}
