import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { UserSocietyMapService } from './user-society-map.service';
import { ApiBearerAuth } from '@nestjs/swagger';
import { CreateUserSocietyMapDto } from './dto/create-user-society-map.dto';
import { UpdateUserSocietyMapDto } from './dto/update-user-society-map.dto';

@Controller('user-society-map')
export class UserSocietyMapController {

    constructor(private userSocietyService: UserSocietyMapService) { }

    @ApiBearerAuth('AuthGuard')
    @Post()
    async createService(@Body() data: CreateUserSocietyMapDto) {
        return this.userSocietyService.executeByActionType('create', data)
    }

    @ApiBearerAuth('access-token')
    @Get(':id')
    async getUser(@Param('id') id: string) {
        return this.userSocietyService.executeByActionType('findOne', id)
    }

    /** Update a user by ID */
    @ApiBearerAuth('access-token')
    @Put(':id')
    async updateUserDetails(@Param('id') id: string, @Body() data: UpdateUserSocietyMapDto) {
        return this.userSocietyService.executeByActionType('update', id, data)
    }

    @ApiBearerAuth('access-token')
    // @UseGuards(JwtAuthGuard)
    @Delete(':id')
    async deleteUser(@Param('id') id: string) {
        return this.userSocietyService.executeByActionType('remove', id)
    }
}
