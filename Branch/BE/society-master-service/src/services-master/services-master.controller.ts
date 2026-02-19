import { Body, Controller, Delete, Get, Param, Post, Put, Query, Req } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { ServicesMasterService } from './services-master.service';
import { CreateServicesMasterDto } from './dto/create-services-master.dto';
import { QueryServiceMasterDto } from './dto/query-services-master.dto';
import { UpdateServiceMasterDto } from './dto/update-services-master.dto';
import express from 'express';

@Controller('services-master')
export class ServicesMasterController {

    constructor(private serviceMasterService: ServicesMasterService) { }

    @ApiBearerAuth('AuthGuard')
    @Post()
    async createService(@Req() req : express.Request,@Body() serviceData: CreateServicesMasterDto) {
        return this.serviceMasterService.executeByActionType('create', serviceData,req)
    }

    /** Get all services with pagination & search */
    @ApiBearerAuth('access-token')
    @Get()
    async findAll(@Query() query: QueryServiceMasterDto) {
        return this.serviceMasterService.executeByActionType('findAll', query);
    }

    @ApiBearerAuth('access-token')
    @Get(':id')
    async getUser(@Param('id') id: string) {
        return this.serviceMasterService.executeByActionType('findOne', id)
    }

    /** Update a user by ID */
    @ApiBearerAuth('access-token')
    @Put(':id')
    async updateUserDetails(@Req() req : express.Request,@Param('id') id: string, @Body() data: UpdateServiceMasterDto) {
        return this.serviceMasterService.executeByActionType('update', id, data,req)
    }

    @ApiBearerAuth('access-token')
    // @UseGuards(JwtAuthGuard)
    @Delete(':id')
    async deleteUser(@Req() req : express.Request,@Param('id') id: string) {
        return this.serviceMasterService.executeByActionType('remove', id,req)
    }

}
