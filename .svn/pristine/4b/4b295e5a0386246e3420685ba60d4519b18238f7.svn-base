import { Module } from '@nestjs/common';
import { StateMasterController } from './state-master.controller';
import { StateMasterService } from './state-master.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StateMasterSqlEntity } from './entities/state-master.entities';

@Module({
  imports: [
    TypeOrmModule.forFeature([StateMasterSqlEntity])
  ],
  controllers: [StateMasterController],
  providers: [StateMasterService]
})
export class StateMasterModule { }
