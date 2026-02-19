import { BadRequestException, HttpException, Injectable, InternalServerErrorException, Logger, NotFoundException, Optional } from '@nestjs/common';
import { CreateFacilityMasterDto } from './dto/create-facility-master.dto';
import { FACILITY } from 'src/common/messages/specific.msg';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FacilitiesMasterSqlEntity } from './entities/facilities-master.entity';
import { facilitiesReqMapperSql } from './mappers/facilities-master.request.mapper';
import { QueryFacilityDto } from './dto/query-facility-master.dto';
import { facilitiesResMapperSql } from './mappers/facilities-master.response.mapper';
import { UpdateFacilityMasterDto } from './dto/update-facility-master.dto';
import { isUUID } from 'class-validator';

@Injectable()
export class FacilitiesMasterService {
    private readonly logger = new Logger(FacilitiesMasterService.name);

    constructor(
        @InjectRepository(FacilitiesMasterSqlEntity)
        private readonly sqlRepo?: Repository<FacilitiesMasterSqlEntity>,
    ) { }

    executeByActionType(fn: string, ...args: any[]) {
        const methodMap: Record<string, Function> = {
            create: this._createFacilitySql.bind(this),
            findAll: this._findAllSql.bind(this),
            findOne: this._findOneSql.bind(this),
            update: this._updateSql.bind(this),
            remove: this._removeUserSql.bind(this),
        };

        const method = methodMap[fn];
        if (!method) throw new Error(`Invalid function: ${fn}`);
        return method(...args);
    }

    /** Create facility */
    async _createFacilitySql(data: CreateFacilityMasterDto) {
        const mappedEntity = facilitiesReqMapperSql(data);
        try {
            const entity = this.sqlRepo!.create({ ...mappedEntity, created_by: '550e8400-e29b-41d4-a716-446655440000' });
            await this.sqlRepo!.save(entity);
            return { message: FACILITY.SUCCESS.FACILITY_CREATED }
        } catch (error) {
            this.logger.error({
                error: error.message,
                stack: error.stack,
                payload: data,
            });
            throw new InternalServerErrorException(FACILITY.ERRORS.CREATE_FAILED);
        }
    }

    /** Get Facilities with Pagination & Filter */
    private async _findAllSql(query: QueryFacilityDto) {
        try {
            const hasQuery =
                query.search ||
                query.page ||
                query.limit ||
                query.sortBy ||
                query.sortOrder;

            const queryBuilder = this.sqlRepo!.createQueryBuilder('facilities_master');

            if (query.search) {
                queryBuilder.andWhere('facilities_master.facility_name ILIKE :s', {
                    s: `%${query.search}%`,
                });
            }

            // Case 1: No query params → return ALL
            if (!hasQuery) {
                const data = await queryBuilder.getMany();
                let finaldata = data.map(facilitiesResMapperSql)
                return {
                    page: null,
                    limit: null,
                    total: data.length,
                    totalPages: 1,
                    data: finaldata, 
                    message: FACILITY.SUCCESS.FACILITY_FETCHED ,
                };
            }

            // Case 2: Query params present → paginate
            const page = Number(query.page) || 1;
            const limit = Number(query.limit) || 10;
            const sortBy = query.sortBy || 'DESC';
            const sortOrder = query.sortOrder || 'DESC';
            const skip = (page - 1) * limit;

            queryBuilder.orderBy(`facilities_master.${sortBy}`, sortOrder as 'ASC' | 'DESC')
                .skip(skip)
                .take(limit);

            const [data, total] = await queryBuilder.getManyAndCount();
            let finaldata = data.map(facilitiesResMapperSql)

            return {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
                data: finaldata,
                message: FACILITY.SUCCESS.FACILITY_FETCHED,
            };
        }
        catch (error) {
            this.logger.error({
                error: error.message,
                stack: error.stack,
                payload: query,
            });
            throw new InternalServerErrorException(FACILITY.ERRORS.FETCH_FAILED);
        }
    }

    /** Find one by id */
    async _findOneSql(id: string) {
        if (!isUUID(id)) {
            throw new BadRequestException(FACILITY.ERRORS.INVALID_FACILITY_ID);
        }
        try {
            const facility = await this.sqlRepo!.findOne({ where: { facility_id: id } });
            if (!facility) {
                throw new NotFoundException(FACILITY.ERRORS.FACILITY_NOT_FOUND);
            }
            let data = facilitiesResMapperSql(facility)
            return { ...data, message: FACILITY.SUCCESS.FACILITY_FETCHED, };
        } catch (error) {
            if (error instanceof HttpException) {
                throw error;
            }
            this.logger.error({
                error: error.message,
                stack: error.stack,
                payload: id,
            });
            throw new InternalServerErrorException(FACILITY.ERRORS.FETCH_FAILED)
        }
    }

    /** Update facility */
    async _updateSql(id: string, data: UpdateFacilityMasterDto) {
        try {
            //Should not update these values.
            delete (data as any).createdBy;
            delete (data as any).createdAt;

            const mappedEntity = facilitiesReqMapperSql(data);

            const isPresent = await this._findOneSql(id)

            if (!isPresent) {
                throw new NotFoundException(FACILITY.ERRORS.FACILITY_NOT_FOUND);
            }
            const result = await this.sqlRepo!.update(id, { ...mappedEntity, updated_by: 'e7b1c2d4-8a9f-4d8a-bb10-123456789abc' })
            const updatedData = await this._findOneSql(id)
            return { ...updatedData, message: FACILITY.SUCCESS.FACILITY_UPDATED }
        } catch (error) {

            if (error instanceof HttpException) {
                throw error;
            }
            this.logger.error({
                error: error.message,
                stack: error.stack,
                payload: id, data,
            });
            throw new InternalServerErrorException(FACILITY.ERRORS.UPDATE_FAILED);
        }
    }

    /** Delete facility */
    async _removeUserSql(id: string) {
        try {
            await this._findOneSql(id)

            await this.sqlRepo!.update({ facility_id: id }, { is_deleted: true })

            return { message: FACILITY.SUCCESS.FACILITY_DELETED };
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

            throw new InternalServerErrorException(FACILITY.ERRORS.DELETE_FAILED);
        }
    }

}

