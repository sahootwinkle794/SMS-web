import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsBoolean, IsInt, IsNotEmpty, IsObject, IsOptional, IsString, IsUUID, MaxLength, Min } from "class-validator";

export class CreateServicesMasterDto {
    @ApiProperty({
        example: 'SRV001',
        required: true
    })
    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    serviceCode: string


    @ApiProperty({
        example: 'service name',
        required: true
    })
    @IsString()
    @IsNotEmpty()
    @MaxLength(150)
    serviceName: string


    @ApiPropertyOptional({
        example: 'a dummy description'
    })
    @IsOptional()
    @IsString()
    description?: string


    @ApiPropertyOptional({
        example: 'INTERNAL',
        description: 'INTERNAL / EXTERNAL / VENDOR',
    })
    @IsOptional()
    @IsString()
    @MaxLength(30)
    serviceType?: string;


    @ApiPropertyOptional({
        example: true,
        default: false
    })
    @IsOptional()
    @IsBoolean()
    isMandatory?: boolean


    @ApiPropertyOptional({
        example: 'https://freepic.jpg'
    })
    @IsOptional()
    @IsString()
    iconUrl: string


    @ApiPropertyOptional({
        example: {
            key1: "value1",
            key2: "value2"
        }
    })
    @IsOptional()
    @IsObject()
    metadata?: Record<string, any>;


    @ApiPropertyOptional({
        example: 1,
        default: 0
    })
    @IsOptional()
    @IsInt()
    @Min(0)
    displayOrder?: number


    @ApiPropertyOptional({
        example: true,
        default: true
    })
    @IsOptional()
    @IsBoolean()
    isActive?: boolean


    @ApiPropertyOptional({
        example: false,
        default: false
    })
    @IsOptional()
    @IsBoolean()
    isDeleted?: boolean


    @ApiPropertyOptional({
        example: '550e8400-e29b-41d4-a716-446655440000',
    })
    @IsOptional()
    @IsUUID()
    createdBy?: string;
}