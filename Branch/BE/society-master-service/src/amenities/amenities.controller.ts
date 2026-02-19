import {
  Controller,
  Post,
  Get,
  Body,
  ParseUUIDPipe,
  Patch,
  Param,
  Query,
  Delete,
  Req,
  BadRequestException,
} from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { AmenityService } from './amenities.service';
import { CreateAmenityDto } from './dto/create-amenities.dto';
import { UpdateAmenityDto } from './dto/update-amenities.dto';
import { USER_UUID_ID } from 'src/common/constants/common.constant';
import { QueryAmenityDto } from './dto/query-amenities.dto';
import express from 'express';

@ApiBearerAuth('access-token')
@Controller('amenities')
export class AmenitiesController {
  constructor(private readonly amenitiesService: AmenityService) {}

  @Post()
  create(@Req() req :express.Request, @Body() dto: CreateAmenityDto) {
    return this.amenitiesService.executeByDBType('create', dto,req);
  }

  @Get(':id')
  getById(@Param('id', ParseUUIDPipe) id: string) {
    return this.amenitiesService.executeByDBType('getById', id);
  }

 @Get()
getAll(@Query() query: QueryAmenityDto) {
  return this.amenitiesService.executeByDBType('getAll', query);
}

  @Patch(':id')
  update(
    @Req() req :express.Request,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateAmenityDto,
  ) {
    return this.amenitiesService.executeByDBType('update', id, dto,req);
  }

  @Delete(':id')
  delete(
    @Param('id', ParseUUIDPipe) id: string,
    @Req() req: Request,
  ) {
    return this.amenitiesService.executeByDBType(
      'delete',
      id,
      // req.user.userId, // UUID from JWT
      req
    );
  }
}

