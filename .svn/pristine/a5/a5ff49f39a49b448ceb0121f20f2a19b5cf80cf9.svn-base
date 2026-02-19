import { Module } from '@nestjs/common';
import { ServicesMasterController } from './services-master.controller';
import { ServicesMasterService } from './services-master.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ServicesMasterEntity } from './entities/services-master.entity';
import { MasterAuditService } from 'src/audit/audit-master.service';
import { MasterAuditLog } from 'src/audit/audit-master.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([ServicesMasterEntity,MasterAuditLog])
  ],
  controllers: [ServicesMasterController],
  providers: [ServicesMasterService,MasterAuditService]
})
export class ServicesMasterModule {

}
