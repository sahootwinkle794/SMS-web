import { BadRequestException, HttpException, Injectable, InternalServerErrorException, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PackageTierMapEntity } from './entities/package-tier-map.entities';
import { Repository } from 'typeorm';
import { CreatePackageTierMapDto } from './dto/create-package-tier-map.dto';
import { packageTierMapRequestMapper } from './mappers/package-tier-map.request.mapper';
import { packageTierMapResponseMapper } from './mappers/package-tier-map.response.mapper';
import { isUUID } from 'class-validator';
import { UpdatePackageTierMapDto } from './dto/update-package-tier-map.dto';
import { PACKAGETIERMAP } from 'src/common/messages/specific.msg';
import { packageTierAllResponseMapper } from './mappers/package-tie-getall.response.mapper';

@Injectable()
export class PackageTierMapService {
    private readonly logger = new Logger(PackageTierMapService.name)

    constructor(
        @InjectRepository(PackageTierMapEntity)
        private readonly sqlRepo?: Repository<PackageTierMapEntity>) {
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

    async _createSql(data: CreatePackageTierMapDto) {
        const mappedData = packageTierMapRequestMapper(data)
        try {
            const saveData = { ...mappedData, created_by: '550e8400-e29b-41d4-a716-446655440000' }
            await this.sqlRepo!.insert(saveData)
            return { message: PACKAGETIERMAP.SUCCESS.PKGTIERMAP_CREATED }
        } catch (error) {
            this.logger.error({
                error: error.message,
                stack: error.stack,
                payload: data,
            });
            throw new InternalServerErrorException(PACKAGETIERMAP.ERRORS.CREATE_FAILED)
        }
    }

    async _findSql(tierCode?: string) {
        try {
            let query = `
      SELECT
        ptm.id,
        ptm.tier_code,
        ptm.tier_price,
        ptm.is_included,
        ptm.status,
        ptm.created_by,
        ptm.created_at,
        ptm.updated_by,
        ptm.updated_at,

        gm.name as tier_name ,

        pm.package_code,
        pm.package_name,
        pm.billing_cycle,
        pm.price,
        pm.allows_trial,
        pm.trial_days

        FROM society_management.package_tier_map AS ptm

        JOIN society_master.package_master AS pm
        ON pm.package_id = ptm.package_id

        JOIN society_master.gencode_master AS gm
        ON gm.gen_code = ptm.tier_code 
    `;

            const params: any[] = [];

            if (tierCode) {
                query += ` WHERE ptm.tier_code = $1 ;`;
                params.push(tierCode);
            }

            const data = await this.sqlRepo?.query(query, params);

            return packageTierAllResponseMapper(data);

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
                PACKAGETIERMAP.ERRORS.FETCH_FAILED,
            );
        }
    }


    /** Find one map by id (Admin use) */
    async _findOneSql(id: string) {
        if (!isUUID(id)) {
            throw new BadRequestException(PACKAGETIERMAP.ERRORS.INVALID_ID);
        }
        try {
            const foundData = await this.sqlRepo!.findOne({ where: { id } });
            if (!foundData) {
                throw new NotFoundException(PACKAGETIERMAP.ERRORS.MAP_NOT_FOUND);
            }
            const data = packageTierMapResponseMapper(foundData);
            return { ...data, message: PACKAGETIERMAP.SUCCESS.PKGTIERMAP_FETCHED };
        } catch (error) {
            if (error instanceof HttpException) {
                throw error;
            }
            this.logger.error({
                error: error.message,
                stack: error.stack,
                payload: id,
            });
            throw new InternalServerErrorException(PACKAGETIERMAP.ERRORS.FETCH_FAILED);
        }
    }

    async _updateSql(id: string, data: UpdatePackageTierMapDto) {
        try {

            delete (data as any).createdBy;
            delete (data as any).createdAt;

            const mappedEntity = packageTierMapRequestMapper(data);

            await this._findOneSql(id)

            await this.sqlRepo!.update(id, { ...mappedEntity, updated_by: 'e7b1c2d4-8a9f-4d8a-bb10-123456789abc' })
            const updatedData = await this._findOneSql(id)
            return { ...updatedData, message: PACKAGETIERMAP.SUCCESS.PKGTIERMAP_UPDATED }

        } catch (error) {
            if (error instanceof HttpException) {
                throw error;
            }
            this.logger.error({
                error: error.message,
                stack: error.stack,
                payload: id,
            });
            throw new InternalServerErrorException(PACKAGETIERMAP.ERRORS.UPDATE_FAILED)
        }
    }

    async _deleteSql(id: string) {
        try {
            await this._findOneSql(id);
            this.sqlRepo?.update({ id }, { status: 2 })
            return { message: PACKAGETIERMAP.SUCCESS.PKGTIERMAP_DELETED }

        } catch (error) {
            if (error instanceof HttpException) {
                throw error;
            }
            this.logger.error({
                error: error.message,
                stack: error.stack,
                payload: id,
            });
            throw new InternalServerErrorException(PACKAGETIERMAP.ERRORS.DELETE_FAILED)
        }
    }
}
