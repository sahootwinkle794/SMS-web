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
import { CreateSocietyLevelDto } from './dto/create-society-lvl.dto';
import { ApiBearerAuth } from '@nestjs/swagger';
import { SocietyLevelService } from './society-level.service';
import { UpdateSocietyLevelDto } from './dto/update-society-lvl.dto';
import { QuerySocietyLevelDto } from './dto/query-society-lvl.dto';
import type { Request } from 'express';

@ApiBearerAuth('access-token')
@Controller('society-level')
export class SocietyLevelController {
  constructor(private readonly societyLevelService: SocietyLevelService) {}
  // GET SOCIETY LEVEL BY ID//
  @Get(':id')
  async getById(@Param('id', ParseUUIDPipe) id: string) {
    return this.societyLevelService.executeByDBType('getById', id);
  }

  // GET SOCIETY LEVEL//

  @Get()
  async getAll(@Query() query: QuerySocietyLevelDto) {
    return this.societyLevelService.executeByDBType('getAll', query);
  }

  //CREATE SOCIETY LEVEL//

  @Post()
  create(@Req() req :Request,@Body() dto: CreateSocietyLevelDto) {
    console.log('inside controller');

    return this.societyLevelService.executeByDBType('create', dto,req);
  }

  //EDIT SOCIETY LEVEL//
  @Patch(':id')
  async updateSocietyLevel(
    @Req() req :Request,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateSocietyLevelDto,
  ) {
    return this.societyLevelService.executeByDBType('update', id, dto,req);
  }

  // DELETE SOCIETY LEVEL//
  @Delete(':id')
  async deleteSocietyLevel(
    @Param('id', ParseUUIDPipe) id: string,
    @Req() req: any,
  ) {

    
    // const deletedBy = req.user?.userId; // from JWT
    const deletedBy = req?.user?.userId || null;

    return this.societyLevelService.executeByDBType('delete', id, deletedBy,req);
  }

}
