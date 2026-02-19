import { ApiProperty } from '@nestjs/swagger';
import {
    IsOptional,
    IsString,
    IsUUID,
    IsEmail,
    IsIn,
    IsNotEmpty,
} from 'class-validator';

export class CreateUserDto {

    @ApiProperty({
        example: 'George',
        required: false,
    })
    @IsOptional()
    @IsString()
    name?: string;

    @ApiProperty({
        example: '6369544875',
        description: 'User mobile number (unique)',
    })
    @IsNotEmpty()
    @IsString()
    mobileNo: string;

    @ApiProperty({
        example: 'george@gmail.com',
        required: false,
    })
    @IsOptional()
    @IsEmail()
    emailId?: string;

    @ApiProperty({
        example: 'c1b7c0c1-9c2a-4a41-bb4e-3a0c0b1d1234',
        description: 'Role id',
        default: null,
        required: false,
    })
    @IsOptional()
    @IsUUID()
    roleId?: string;

    @ApiProperty({
        example: 1,
        default: 1,
        required: false,
    })
    @IsOptional()
    @IsIn([0, 1, 2])
    status?: number;

    @ApiProperty({
        example: 'hashed_refresh_token_value',
        required: false,
    })
    @IsOptional()
    @IsString()
    refreshToken?: string;

    
}
