import { ApiProperty, PartialType } from "@nestjs/swagger";
import { CreatePackageMasterDto } from "./create-package-master.dto";
import { IsEnum } from "class-validator";

export enum PackageStatus {
    INACTIVE = 0,
    ACTIVE = 1,
    SUSPENDED = 2,
}

export class UpdatePackageMasterDto extends PartialType(CreatePackageMasterDto) {
    @ApiProperty({
        enum: PackageStatus,
        example: PackageStatus.ACTIVE,
        description: '0 = INACTIVE, 1 = ACTIVE, 2 = SUSPENDED'
    })
    @IsEnum(PackageStatus)
    status: PackageStatus;
}