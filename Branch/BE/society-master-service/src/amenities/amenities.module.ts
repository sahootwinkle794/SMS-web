


import { Module, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
// import { MenuSqlEntity } from './entities/society-level.entity';
import { AmenityService } from './amenities.service';
import { AmenityEntity } from './entities/amenities.entity';
import { AmenitiesController } from './amenities.controller';
import { MasterAuditService } from 'src/audit/audit-master.service';
import { MasterAuditLog } from 'src/audit/audit-master.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([AmenityEntity,MasterAuditLog]),
  ],
  controllers: [AmenitiesController],
  providers: [AmenityService, ConfigService,MasterAuditService],
  exports: [AmenityService],
})
export class AmenityModule implements OnModuleInit {
  constructor(private readonly configService: ConfigService) {}

  onModuleInit() {
    Logger.log(
      `Amenities Module initialized with PostgreSQL`,
      'Amenities Module',
    );
  }
}
