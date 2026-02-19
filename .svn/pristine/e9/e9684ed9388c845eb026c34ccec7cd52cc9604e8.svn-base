import { Body, Controller, Delete, Get, Param, Post, Put, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { CreateFacilityMasterDto } from './dto/create-facility-master.dto';
import { FacilitiesMasterService } from './facilities-master.service';
import { QueryFacilityDto } from './dto/query-facility-master.dto';
import { UpdateFacilityMasterDto } from './dto/update-facility-master.dto';

@Controller('facilities-master')
export class FacilitiesMasterController {

    constructor(private facilityService: FacilitiesMasterService) { }

    @ApiBearerAuth('access-token')
    // @UseGuards(JwtAuthGuard)
    @Post()
    async createFacilities(@Body() data: CreateFacilityMasterDto) {
        return this.facilityService.executeByActionType('create', data)
    }

    /** Get all facilities with pagination & search */
    @ApiBearerAuth('access-token')
    // @UseGuards(JwtAuthGuard)
    @Get()
    async findAll(@Query() query: QueryFacilityDto) {
        return this.facilityService.executeByActionType('findAll', query);
    }

    /** Get one facility by id */
    @ApiBearerAuth('access-token')
    // @UseGuards(JwtAuthGuard)
    @Get(':id')
    async getUser(@Param('id') id: string) {
        return this.facilityService.executeByActionType('findOne', id)
    }

    /** Update a facility by id */
    @ApiBearerAuth('access-token')
    // @UseGuards(JwtAuthGuard)
    @Put(':id')
    async updateUserDetails(@Param('id') id: string, @Body() data: UpdateFacilityMasterDto) {
        return this.facilityService.executeByActionType('update', id, data)
    }

    /** Delete a facility */
    @ApiBearerAuth('access-token')
    // @UseGuards(JwtAuthGuard)
    @Delete(':id')
    async deleteUser(@Param('id') id: string) {
        return this.facilityService.executeByActionType('remove', id)
    }
}
