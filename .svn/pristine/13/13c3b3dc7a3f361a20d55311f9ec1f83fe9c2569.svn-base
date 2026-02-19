import { Body, Controller, Delete, Get, Param, Post, Put, Query, Req } from '@nestjs/common';
import { GencodeMasterService } from './gencode-master.service';
import { ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { CreateGencodeMasterDto } from './dto/create-gencode-master.dto';
import { UpdateGencodeMasterDto } from './dto/update-gencode-master.dto';
import type {Request} from 'express'

@Controller('gencode-master')
export class GencodeMasterController {

    constructor(private gencodeService: GencodeMasterService) { }

    //  Create gencode
    @ApiBearerAuth('access-token')
    // @UseGuards(JwtAuthGuard)
    @Post()
    async createGencode(@Req() req : Request ,@Body() data: CreateGencodeMasterDto) {
        return this.gencodeService.executeByActionType('create', data,req)
    }

    //  Get gencodes by groupCode (for dropdowns)
    @ApiQuery({
        name: 'groupCode',
        required: false,
    })
    @Get()
    async getByGroupCode(@Query('groupCode') groupCode: string) {
        return this.gencodeService.executeByActionType('findAll', groupCode);
    }

    /** Get one gencode by id */
    @ApiBearerAuth('access-token')
    @Get(':id')
    async getGencode(@Param('id') id: string) {
        return this.gencodeService.executeByActionType('findOne', id)
    }

    /** Update a gencode by id */
    @ApiBearerAuth('access-token')
    @Put(':id')
    async updateGencode(@Req() req : Request ,@Param('id') id: string, @Body() data: UpdateGencodeMasterDto) {
        return this.gencodeService.executeByActionType('update', id, data,req)
    }

    /** Delete a facility */
    @ApiBearerAuth('access-token')
    @Delete(':id')
    async deleteGencode(@Req() req : Request ,@Param('id') id: string) {
        return this.gencodeService.executeByActionType('remove', id,req)
    }
}
