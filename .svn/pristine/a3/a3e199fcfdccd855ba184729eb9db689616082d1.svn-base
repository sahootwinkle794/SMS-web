import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsBoolean, IsEnum, IsInt, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, IsUUID, MaxLength, Min } from "class-validator";

export enum BillingCycle {
    MONTHLY = 'MONTHLY',
    QUARTERLY = 'QUARTERLY',
    HALF_YEARLY = 'HALF_YEARLY',
    YEARLY = 'YEARLY',
    CUSTOM = 'CUSTOM',
}

export class CreatePackageMasterDto {

    @ApiProperty({
        example: 'BASIC89970',
        maxLength: 50,
    })
    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    packageCode: string;

    @ApiProperty({
        example: 'Basic Monthly Package',
        maxLength: 150,
    })
    @IsString()
    @IsNotEmpty()
    @MaxLength(150)
    packageName: string;

    @ApiProperty({
        enum: BillingCycle,
        example: BillingCycle.MONTHLY,
    })
    @IsEnum(BillingCycle)
    billingCycle: BillingCycle;

    @ApiPropertyOptional({
        example: 30,
        description: 'Duration in days (optional for CUSTOM plans)',
    })
    @IsOptional()
    @IsInt()
    @IsPositive()
    durationDays?: number;

    @ApiProperty({
        example: 999.99,
        description: 'Package price',
    })
    @IsNumber({ maxDecimalPlaces: 2 })
    @IsPositive()
    price: number;

    @ApiPropertyOptional({
        example: true,
        default: false,
    })
    @IsOptional()
    @IsBoolean()
    allowsTrial?: boolean = false;

    @ApiPropertyOptional({
        example: 7,
        default: 0,
    })
    @IsOptional()
    @IsInt()
    @Min(0)
    trialDays?: number = 0;
}