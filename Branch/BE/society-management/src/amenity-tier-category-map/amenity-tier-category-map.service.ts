import { BadRequestException, HttpException, Injectable, InternalServerErrorException, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TierCategoryMapEntity } from './entities/amenity-tier-category-map.entities';
import { CreateAmenityTierCategoryMapDto } from './dto/create-amenity-tier-category-map.dto';
import { UpdateAmenityTierCategoryMap } from './dto/update-amenity-tier-category-map.dto';
import { amenityTierCategoryMapReqMapper } from './mappers/amenity-tier-category-map.request.mapper';
import { isUUID } from 'class-validator';
import { AMENITYTIERCATGMAP } from 'src/common/messages/specific.msg';
import { amenityTierCategoryMapResponseMapper } from './mappers/amenity-tier-category-map.response';
import { amenityTierCategoryAllResponseMapper } from './mappers/amenity-tier-category-getall.response.mapper';

@Injectable()
export class TierCategoryMapService {

    private readonly logger = new Logger(TierCategoryMapService.name);

    constructor(
        @InjectRepository(TierCategoryMapEntity)
        private readonly sqlRepo?: Repository<TierCategoryMapEntity>
    ) { }

    executeByActionType(fn: string, ...args: any[]) {
        const methodMap: Record<string, Function> = {
            create: this._createSql.bind(this),
            findAll: this._findSql.bind(this),
            findOne: this._findOneSql.bind(this),
            update: this._updateSql.bind(this),
            remove: this._removeSql.bind(this),
        };

        const method = methodMap[fn];
        if (!method) throw new Error(`Invalid function: ${fn}`);
        return method(...args);
    }

    async _createSql(data: CreateAmenityTierCategoryMapDto, req: any) {
        try {

            const uniqueCategories = [...new Set(data.categoryCodes)];

            const mappedEntities = uniqueCategories.map((code) =>
                amenityTierCategoryMapReqMapper({
                    ...data,
                    categoryCode: code,
                    createdBy: req.user.userId,
                })
            );

            const entities = this.sqlRepo!.create(mappedEntities);

            await this.sqlRepo!.save(entities);

            return { message: AMENITYTIERCATGMAP.SUCCESS.USERMAP_CREATED };

        } catch (error) {
            this.logger.error({
                error: error.message,
                stack: error.stack,
                payload: data,
            });

            throw new InternalServerErrorException(
                AMENITYTIERCATGMAP.ERRORS.CREATE_FAILED
            );
        }
    }


    async _findSql(tierCode?: string) {
        try {
            let query = `
            SELECT
                atcm.id,
                atcm.tier_code,
                atcm.category_code,
                atcm.display_order,
                atcm.status,
                atcm.created_by,
                atcm.created_at,
                atcm.updated_by,
                atcm.updated_at,

                tier_gc.name     AS tier_name,
                category_gc.name AS category_name

            FROM society_management.amenity_tier_category_map atcm

            LEFT JOIN society_master.gencode_master tier_gc
              ON tier_gc.group_code = 'AMENITY_TIER'
             AND tier_gc.gen_code   = atcm.tier_code

            LEFT JOIN society_master.gencode_master category_gc
              ON category_gc.group_code = 'AMENITY_CATEGORY'
             AND category_gc.gen_code   = atcm.category_code
        `;

            const params: any[] = [];

            if (tierCode) {
                params.push(tierCode);
                query += ` WHERE atcm.tier_code = $1`;
            }

            const data = await this.sqlRepo!.query(query, params);

            return amenityTierCategoryAllResponseMapper(data);

        } catch (error) {
            if (error instanceof HttpException) {
                throw error;
            }

            this.logger.error({
                error: error.message,
                stack: error.stack,
                payload: tierCode,
            });

            throw new InternalServerErrorException(
                AMENITYTIERCATGMAP.ERRORS.FETCH_FAILED,
            );
        }
    }


    async _findOneSql(id: string) {
        if (!isUUID(id)) {
            throw new BadRequestException(AMENITYTIERCATGMAP.ERRORS.INVALID_ID);
        }
        try {
            const mapped = await this.sqlRepo!.findOne({ where: { id } });
            if (!mapped) {
                throw new NotFoundException(AMENITYTIERCATGMAP.ERRORS.MAP_NOT_FOUND);
            }
            let data = amenityTierCategoryMapResponseMapper(mapped)
            return { ...data, message: AMENITYTIERCATGMAP.SUCCESS.USERMAP_FETCHED };
        } catch (error) {
            if (error instanceof HttpException) {
                throw error;
            }
            this.logger.error({
                error: error.message,
                stack: error.stack,
                payload: id,
            });
            throw new InternalServerErrorException(AMENITYTIERCATGMAP.ERRORS.FETCH_FAILED)
        }
    }

    async _updateSql(id: string, data: UpdateAmenityTierCategoryMap, req: any) {
        try {
            // Should not update these values
            delete (data as any).createdBy;
            delete (data as any).createdAt;

            // If multiple categories are sent, convert to single string
            if (data.categoryCodes && Array.isArray(data.categoryCodes)) {
                const uniqueCategories = [...new Set(data.categoryCodes)];
                (data as any).categoryCode = uniqueCategories.join(',');
            }

            const mappedEntity = amenityTierCategoryMapReqMapper(data);

            await this._findOneSql(id);

            await this.sqlRepo!.update(id, {
                ...mappedEntity,
                updated_by: req.user.userId,
                updated_at: new Date(),
            });

            const updatedData = await this._findOneSql(id);

            return {
                ...updatedData,
                message: AMENITYTIERCATGMAP.SUCCESS.USERMAP_UPDATED,
            };

        } catch (error) {

            if (error instanceof HttpException) {
                throw error;
            }

            this.logger.error({
                error: error.message,
                stack: error.stack,
                payload: { id, data },
            });

            throw new InternalServerErrorException(
                AMENITYTIERCATGMAP.ERRORS.UPDATE_FAILED
            );
        }
    }


    async _removeSql(id: string) {
        try {
            await this._findOneSql(id)

            await this.sqlRepo!.update({ id }, { status: 2 })

            return { message: AMENITYTIERCATGMAP.SUCCESS.USERMAP_DELETED };
        } catch (error) {
            if (error instanceof HttpException) {
                throw error;
            }

            // Unexpected / DB errors → log
            this.logger.error({
                error: error.message,
                stack: error.stack,
                payload: id,
            });

            throw new InternalServerErrorException(AMENITYTIERCATGMAP.ERRORS.DELETE_FAILED);
        }
    }

}
