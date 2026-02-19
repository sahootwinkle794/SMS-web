import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { PackageTierMapService } from './package-tier-map.service';
import { ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { CreatePackageTierMapDto } from './dto/create-package-tier-map.dto';
import { UpdatePackageTierMapDto } from './dto/update-package-tier-map.dto';

@Controller('package-tier-map')
export class PackageTierMapController {

    constructor(private packageTierService: PackageTierMapService) { }

    @ApiBearerAuth('Authguard')
    @Post()
    async createCategoryAmenityMap(@Body() data: CreatePackageTierMapDto) {
        return this.packageTierService.executeByAction('create', data);
    }

    @ApiQuery({
        name: 'TierCode',
        required: false,
        example: 'CORE'
    })
    @Get()
    async getCategoryAmenityMap(@Query('TierCode') TierCode?: string) {
        return this.packageTierService.executeByAction('find', TierCode);
        //may be i need amenity name .
    }

    @Put(':id')
    async updateCategoryAmenityMap(@Param('id') id: string, @Body() data: UpdatePackageTierMapDto) {
        return this.packageTierService.executeByAction('update', id, data);
    }

    @Delete(':id')
    async deleteCategoryAmenityMap(@Param('id') id: string) {
        return this.packageTierService.executeByAction('delete', id)
    }
}
