import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FacilitiesMasterController } from './facilities-master.controller';
import { FacilitiesMasterService } from './facilities-master.service';
import { FacilitiesMasterSqlEntity } from './entities/facilities-master.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([FacilitiesMasterSqlEntity]),
  ],
  controllers: [FacilitiesMasterController],
  providers: [FacilitiesMasterService],
})
export class FacilitiesMasterModule {}
