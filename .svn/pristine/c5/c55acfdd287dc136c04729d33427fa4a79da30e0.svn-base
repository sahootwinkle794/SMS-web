import { Injectable, Logger } from '@nestjs/common';
import { Repository } from 'typeorm';
import { StateMasterSqlEntity } from './entities/state-master.entities';
import { InjectRepository } from '@nestjs/typeorm';
import { stateResMapper } from './mappers/state-master.response.mapper';

@Injectable()
export class StateMasterService {

    private readonly logger = new Logger(StateMasterService.name);

    constructor(
        @InjectRepository(StateMasterSqlEntity)
        private readonly sqlRepo?: Repository<StateMasterSqlEntity>,
    ) { }

    executeByActionType(fn: string, ...args: any[]) {
        const methodMap: Record<string, Function> = {
            findAll: this._findAllSql.bind(this)
        };

        const method = methodMap[fn];
        if (!method) throw new Error(`Invalid function: ${fn}`);
        return method(...args);
    }

    async _findAllSql() {
        try {
            let result = await this.sqlRepo!.find({
                where: { status: 1 },
                order: { state_name: 'ASC' }
            });
            
            return stateResMapper(result)
        } catch (error) {
            this.logger.error('Error while fetching active states', error.stack);
            throw error;
        }
    }




}
