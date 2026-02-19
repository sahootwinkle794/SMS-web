import { BadRequestException, HttpException, Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DistrictMasterSqlEntity } from './entities/district-master.entity';
import { districtResMapper } from './mappers/district-master.response.mappers';
import { DISTRICT } from 'src/common/messages/specific.msg';

@Injectable()
export class DistrictMasterService {
    private readonly logger = new Logger(DistrictMasterService.name);

    constructor(
        @InjectRepository(DistrictMasterSqlEntity)
        private readonly sqlRepo?: Repository<DistrictMasterSqlEntity>,
    ) { }

    executeByActionType(fn: string, ...args: any[]) {
        const methodMap: Record<string, Function> = {
            findAll: this._findAllByStateCode.bind(this)
        };

        const method = methodMap[fn];
        if (!method) throw new Error(`Invalid function: ${fn}`);
        return method(...args);
    }

    async _findAllByStateCode(stateCode: number) {
        try {
            if (!Number.isInteger(stateCode)) {
                throw new BadRequestException(DISTRICT.ERRORS.INVALID_ID);
            }
            const districts = await this.sqlRepo!.find({
                where: { state_code: stateCode, status: 1 },
                order: { district_name: 'ASC' }
            });

            return districtResMapper(districts);
        } catch (error) {
            if (error instanceof HttpException) {
                throw error;
            }
            this.logger.error({
                error: error.message,
                stack: error.stack,
                payload: stateCode,
            });
            throw new InternalServerErrorException(DISTRICT.ERRORS.FETCH_FAILED)
        }
    }



}
