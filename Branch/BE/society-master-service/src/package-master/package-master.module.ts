import { Module } from '@nestjs/common';
import { PackageMasterController } from './package-master.controller';
import { PackageMasterService } from './package-master.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PackageMasterSql } from './entities/package-master.entities';
import { MasterAuditService } from 'src/audit/audit-master.service';
import { MasterAuditLog } from 'src/audit/audit-master.entity';

@Module({
  imports:[
    TypeOrmModule.forFeature([PackageMasterSql,MasterAuditLog])
  ],
  controllers: [PackageMasterController],
  providers: [PackageMasterService,MasterAuditService]
})
export class PackageMasterModule {}
