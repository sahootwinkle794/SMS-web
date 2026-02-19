import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
    IsNotEmpty,
    IsOptional,
    IsString,
    IsInt,
    MaxLength,
    Min,
    Max,
    IsIn,
} from 'class-validator';

export class CreateGencodeMasterDto {
    @ApiProperty({
        example: 'GENDER',
        description: 'Group code under which this general code belongs',
    })
    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    groupCode: string;

    @ApiProperty({
        example: 'M',
        description: 'General code value',
    })
    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    genCode: string;

    @ApiProperty({
        example: 'Male',
        description: 'Display name for the general code',
    })
    @IsString()
    @IsNotEmpty()
    @MaxLength(150)
    genName: string;

    @ApiProperty({
        example: 1,
        default: 1,
        required: false,
    })
    @IsOptional()
    @IsIn([0, 1, 2])
    status?: number;
}
