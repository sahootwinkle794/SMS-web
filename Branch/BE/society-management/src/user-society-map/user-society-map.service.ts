import { BadRequestException, HttpException, Injectable, InternalServerErrorException, Logger, NotFoundException } from '@nestjs/common';
import { CreateUserSocietyMapDto } from './dto/create-user-society-map.dto';
import { UpdateUserSocietyMapDto } from './dto/update-user-society-map.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { UserSocietyMapEntity } from './entities/user-society-map.entities';
import { Repository } from 'typeorm';
import { userSocietyReqMapper } from './mappers/user-society.request.mapper';
import { USERSOCIETYMAP } from 'src/common/messages/specific.msg';
import { isUUID } from 'class-validator';
import { userSocietyResponseMapper } from './mappers/user-society.response.mapper';

@Injectable()
export class UserSocietyMapService {

    private readonly logger = new Logger(UserSocietyMapService.name);

    constructor(
        @InjectRepository(UserSocietyMapEntity)
        private readonly sqlRepo?: Repository<UserSocietyMapEntity>
    ) { }

    executeByActionType(fn: string, ...args: any[]) {
        const methodMap: Record<string, Function> = {
            create: this._createSql.bind(this),
            findOne: this._findOneSql.bind(this),
            update: this._updateSql.bind(this),
            remove: this._removeSql.bind(this),
        };

        const method = methodMap[fn];
        if (!method) throw new Error(`Invalid function: ${fn}`);
        return method(...args);
    }

    async _createSql(data: CreateUserSocietyMapDto) {
        const mappedEntity = userSocietyReqMapper(data);
        try {
            const entity = this.sqlRepo!.create({ ...mappedEntity, created_by: '550e8400-e29b-41d4-a716-446655440000' });
            await this.sqlRepo!.save(entity);
            return { message: USERSOCIETYMAP.SUCCESS.USERMAP_CREATED }
        } catch (error) {
            this.logger.error({
                error: error.message,
                stack: error.stack,
                payload: data,
            });
            throw new InternalServerErrorException(USERSOCIETYMAP.ERRORS.CREATE_FAILED);
        }
    }

    async _findOneSql(id: string) {
        if (!isUUID(id)) {
            throw new BadRequestException(USERSOCIETYMAP.ERRORS.INVALID_ID);
        }
        try {
            const mapped = await this.sqlRepo!.findOne({ where: { id } });
            if (!mapped) {
                throw new NotFoundException(USERSOCIETYMAP.ERRORS.MAP_NOT_FOUND);
            }
            let data = userSocietyResponseMapper(mapped)
            return { ...data, message: USERSOCIETYMAP.SUCCESS.USERMAP_FETCHED };
        } catch (error) {
            if (error instanceof HttpException) {
                throw error;
            }
            this.logger.error({
                error: error.message,
                stack: error.stack,
                payload: id,
            });
            throw new InternalServerErrorException(USERSOCIETYMAP.ERRORS.FETCH_FAILED)
        }
    }

    async _updateSql(id: string, data: UpdateUserSocietyMapDto) {
        try {
            //Should not update these values.
            delete (data as any).createdBy;
            delete (data as any).createdAt;

            const mappedEntity = userSocietyReqMapper(data);

            const isPresent = await this._findOneSql(id)

            if (!isPresent) {
                throw new NotFoundException(USERSOCIETYMAP.ERRORS.MAP_NOT_FOUND);
            }
            const result = await this.sqlRepo!.update(id, { ...mappedEntity, updated_by: 'e7b1c2d4-8a9f-4d8a-bb10-123456789abc' })
            const updatedData = await this._findOneSql(id)
            return { ...updatedData, message: USERSOCIETYMAP.SUCCESS.USERMAP_UPDATED }
        } catch (error) {

            if (error instanceof HttpException) {
                throw error;
            }
            this.logger.error({
                error: error.message,
                stack: error.stack,
                payload: id, data,
            });
            throw new InternalServerErrorException(USERSOCIETYMAP.ERRORS.UPDATE_FAILED);
        }
    }

    async _removeSql(id: string) {
        try {
            await this._findOneSql(id)

            await this.sqlRepo!.update({ id }, { is_active: false })

            return { message: USERSOCIETYMAP.SUCCESS.USERMAP_DELETED };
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

            throw new InternalServerErrorException(USERSOCIETYMAP.ERRORS.DELETE_FAILED);
        }
    }


}
