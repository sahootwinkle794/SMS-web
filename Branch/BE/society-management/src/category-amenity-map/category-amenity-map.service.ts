import { BadRequestException, HttpException, Injectable, InternalServerErrorException, Logger, NotFoundException } from '@nestjs/common';
import { CreateCategoryAmenityMapDto } from './dto/create-category-amenity-map.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { CategoryAmenityMapEntity } from './entities/category-amenity-map.entities';
import { categoryAmenityRequestMapper } from './mappers/category-amenity-map.request';
import { Repository } from 'typeorm';
import { CATGAMENITYMAP } from 'src/common/messages/specific.msg';
import { categoryAmenityResponseMapper } from './mappers/category-amenity-map.response';
import { isUUID } from 'class-validator';
import { UpdateCategoryAmenityMapDto } from './dto/update-category-amenity-map.dto';
import { categoryAmenityMapAllResponseMapper } from './mappers/category-amenity-getall.response.mapper';

@Injectable()
export class CategoryAmenityMapService {
    private readonly logger = new Logger(CategoryAmenityMapService.name)

    constructor(
        @InjectRepository(CategoryAmenityMapEntity)
        private readonly sqlRepo?: Repository<CategoryAmenityMapEntity>) {

    }

    executeByAction(fnName: string, ...args: any[]) {
        const methodMap: Record<string, Function> = {
            'create': this._createSql.bind(this),
            'find': this._findSql.bind(this),
            'update': this._updateSql.bind(this),
            'delete': this._deleteSql.bind(this),
        }
        const method = methodMap[fnName];
        if (!method) throw new Error(`Invalid function: ${fnName}`);
        return method(...args);
    }

    async _createSql(data: CreateCategoryAmenityMapDto) {
        const mappedData = categoryAmenityRequestMapper(data)
        try {
            const saveData = { ...mappedData, created_by: '550e8400-e29b-41d4-a716-446655440000' }
            await this.sqlRepo!.insert(saveData)
            return { message: CATGAMENITYMAP.SUCCESS.CATGMAP_CREATED }
        } catch (error) {
            this.logger.error({
                error: error.message,
                stack: error.stack,
                payload: data,
            });
            throw new InternalServerErrorException(CATGAMENITYMAP.ERRORS.CREATE_FAILED)
        }
    }

    async _findSql(catgCode?: string) {
        try {
            let query = `
                SELECT
                cam.id,
                cam.category_code,
                cam.display_order,
                cam.status AS mapping_status,
                cam.created_by,
                cam.created_at,
                cam.updated_by,
                cam.updated_at,
                
                gm.name AS gencode_name,
                
                am.amenity_code,
                am.amenity_name,
                am.description,
                am.icon_url,
                am.is_chargeable,
                am.is_active,
                am.metadata AS amenity_metadata

                FROM society_management.category_amenity_map AS cam

                JOIN society_master.gencode_master AS gm
                    ON gm.group_code = 'AMENITY_CATEGORY'
                    AND gm.gen_code = $1

                JOIN society_master.amenities_master AS am
                    ON am.amenity_id = cam.amenity_id

            `;

            const params: any[] = [];

            if (catgCode) {
                params.push(catgCode);
            }

            const data = await this.sqlRepo?.query(query, params);

            return categoryAmenityMapAllResponseMapper(data);

        } catch (error) {
            if (error instanceof HttpException) {
                throw error;
            }

            this.logger.error({
                error: error.message,
                stack: error.stack,
                payload: catgCode,
            });

            throw new InternalServerErrorException(
                CATGAMENITYMAP.ERRORS.FETCH_FAILED,
            );
        }
    }

    /** Find one map by id (Admin use) */
    async _findOneSql(id: string) {
        if (!isUUID(id)) {
            throw new BadRequestException(CATGAMENITYMAP.ERRORS.INVALID_ID);
        }
        try {
            const foundData = await this.sqlRepo!.findOne({ where: { id } });
            if (!foundData) {
                throw new NotFoundException(CATGAMENITYMAP.ERRORS.MAP_NOT_FOUND);
            }
            const data = categoryAmenityResponseMapper(foundData);
            return { ...data, message: CATGAMENITYMAP.SUCCESS.CATGMAP_FETCHED };
        } catch (error) {
            if (error instanceof HttpException) {
                throw error;
            }
            this.logger.error({
                error: error.message,
                stack: error.stack,
                payload: id,
            });
            throw new InternalServerErrorException(CATGAMENITYMAP.ERRORS.FETCH_FAILED);
        }
    }

    async _updateSql(id: string, data: UpdateCategoryAmenityMapDto) {
        try {

            delete (data as any).createdBy;
            delete (data as any).createdAt;

            const mappedEntity = categoryAmenityRequestMapper(data);

            await this._findOneSql(id)

            await this.sqlRepo!.update(id, { ...mappedEntity, updated_by: 'e7b1c2d4-8a9f-4d8a-bb10-123456789abc' })
            const updatedData = await this._findOneSql(id)
            return { ...updatedData, message: CATGAMENITYMAP.SUCCESS.CATGMAP_UPDATED }

        } catch (error) {
            if (error instanceof HttpException) {
                throw error;
            }
            this.logger.error({
                error: error.message,
                stack: error.stack,
                payload: id,
            });
            throw new InternalServerErrorException(CATGAMENITYMAP.ERRORS.UPDATE_FAILED)
        }
    }

    async _deleteSql(id: string) {
        try {
            await this._findOneSql(id);
            this.sqlRepo?.update({ id }, { status: 2 })
            return { message: CATGAMENITYMAP.SUCCESS.CATGMAP_DELETED }

        } catch (error) {
            if (error instanceof HttpException) {
                throw error;
            }
            this.logger.error({
                error: error.message,
                stack: error.stack,
                payload: id,
            });
            throw new InternalServerErrorException(CATGAMENITYMAP.ERRORS.DELETE_FAILED)
        }
    }
}




