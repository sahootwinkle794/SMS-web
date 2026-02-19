import { Controller, Get } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { StateMasterService } from './state-master.service';

@Controller('state-master')
export class StateMasterController {

    constructor(private stateService:StateMasterService){}

    @ApiBearerAuth('access-token')
    @Get()
    async getStates(){
        return this.stateService.executeByActionType('findAll')
    }
}
