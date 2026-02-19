import { Body, Controller, Delete, Get, Param, Post, Put, Query, Req } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { PackageMasterService } from './package-master.service';
import { CreatePackageMasterDto } from './dto/create-package-master.dto';
import { QueryPackageMasterDto } from './dto/query-package-master.dto';
import { UpdatePackageMasterDto } from './dto/update-package-master.dto';
import type { Request } from 'express';

@Controller('package-master')
export class PackageMasterController {

    constructor(private packageService: PackageMasterService) { }

    @ApiBearerAuth('access-token')
    // @UseGuards(JwtAuthGuard)
    @Post()
    async createFacilities(@Req() req : Request ,@Body() data: CreatePackageMasterDto) {
        return this.packageService.executeByActionType('create', data)
    }

    /** Get all facilities with pagination & search */
    @ApiBearerAuth('access-token')
    // @UseGuards(JwtAuthGuard)
    @Get()
    async findAll(@Query() query: QueryPackageMasterDto) {
        return this.packageService.executeByActionType('findAll', query);
    }

    /** Get one facility by id */
    @ApiBearerAuth('access-token')
    // @UseGuards(JwtAuthGuard)
    @Get(':id')
    async getUser(@Param('id') id: string) {
        return this.packageService.executeByActionType('findOne', id)
    }

    /** Update a facility by id */
    @ApiBearerAuth('access-token')
    // @UseGuards(JwtAuthGuard)
    @Put(':id')
    async updateUserDetails(@Req() req : Request ,@Param('id') id: string, @Body() data: UpdatePackageMasterDto) {
        return this.packageService.executeByActionType('update', id, data,req)
    }

    /** Delete a facility */
    @ApiBearerAuth('access-token')
    // @UseGuards(JwtAuthGuard)
    @Delete(':id')
    async deleteUser(@Req() req : Request ,@Param('id') id: string) {
        return this.packageService.executeByActionType('remove', id,req)
    }
}
