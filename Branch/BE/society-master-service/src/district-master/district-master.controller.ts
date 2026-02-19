import { Controller, Get, Param } from '@nestjs/common';
import { DistrictMasterService } from './district-master.service';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('district-master')
export class DistrictMasterController {
    constructor(private districtService: DistrictMasterService) { }

    @Get(':id')
    async getDist(@Param('id') id: string) {
        return this.districtService.executeByActionType('findAll', Number(id))
    }
}
