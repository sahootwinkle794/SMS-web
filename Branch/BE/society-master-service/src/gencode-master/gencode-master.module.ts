import { Module } from '@nestjs/common';
import { GencodeMasterController } from './gencode-master.controller';
import { GencodeMasterService } from './gencode-master.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GencodeMasterEntity } from './entities/gencode-master.entities';
import { MasterAuditService } from 'src/audit/audit-master.service';
import { MasterAuditLog } from 'src/audit/audit-master.entity';

@Module({
   imports:[
      TypeOrmModule.forFeature([GencodeMasterEntity,MasterAuditLog])
    ],
  controllers: [GencodeMasterController],
  providers: [GencodeMasterService,MasterAuditService]
})
export class GencodeMasterModule {}
