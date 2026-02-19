import { IsUUID, IsString, IsOptional, IsBoolean, IsNumberString, IsInt, Matches } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePackageTierMapDto {
    @ApiProperty({
        description: 'Package id',
        example: '151f21fb-6dad-4529-b875-60ecb58dc996',
    })
    @IsUUID()
    packageId: string;

    @ApiProperty({
        description: 'Amenity tier code',
        example: 'CORE',
    })
    @IsString()
    tierCode: string;

    @ApiPropertyOptional({
        description: 'Tier price',
        example: '1999.00',
    })
    @IsOptional()
    @IsString()
    @Matches(/^\d+(\.\d{1,2})?$/, {
        message: 'tierPrice must be a valid value',
    })
    tierPrice?: string;


    @ApiPropertyOptional({
        description: 'Whether tier is included in the package',
        example: true,
        default: true,
    })
    @IsOptional()
    @IsBoolean()
    isIncluded?: boolean;

    @ApiPropertyOptional({
        description: 'Record status',
        example: 1,
        default: 1,
    })
    @IsOptional()
    @IsInt()
    status?: number;
}
