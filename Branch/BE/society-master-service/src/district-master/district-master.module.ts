import { Module } from '@nestjs/common';
import { DistrictMasterController } from './district-master.controller';
import { DistrictMasterService } from './district-master.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DistrictMasterSqlEntity } from './entities/district-master.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([DistrictMasterSqlEntity])
  ],
  controllers: [DistrictMasterController],
  providers: [DistrictMasterService]
})
export class DistrictMasterModule { }
