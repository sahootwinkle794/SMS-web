import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiProperty, ApiQuery } from '@nestjs/swagger';
import { CreateCategoryAmenityMapDto } from './dto/create-category-amenity-map.dto';
import { CategoryAmenityMapService } from './category-amenity-map.service';
import { UpdateCategoryAmenityMapDto } from './dto/update-category-amenity-map.dto';

@Controller('category-amenity-map')
export class CategoryAmenityMapController {

    constructor(private categoryamenityService: CategoryAmenityMapService) { }

    @ApiBearerAuth('Authguard')
    @Post()
    async createCategoryAmenityMap(@Body() data: CreateCategoryAmenityMapDto) {
        return this.categoryamenityService.executeByAction('create', data);
    }

    @ApiQuery({
        name: 'CategoryCode',
        required: false,
        example: 'SECURITY'
    })
    @Get()
    async getCategoryAmenityMap(@Query('CategoryCode') categoryCode?: string) {
        return this.categoryamenityService.executeByAction('find', categoryCode);
        //may be i need amenity name .
    }

    @Put(':id')
    async updateCategoryAmenityMap(@Param('id') id: string, @Body() data: UpdateCategoryAmenityMapDto) {
        return this.categoryamenityService.executeByAction('update', id, data);
    }

    @Delete(':id')
    async deleteCategoryAmenityMap(@Param('id') id: string) {
        return this.categoryamenityService.executeByAction('delete', id)
    }
}
