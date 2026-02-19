


import { Module, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
// import { MenuSqlEntity } from './entities/society-level.entity';
import { SocietyLevelController } from './society-level.controller';
import { SocietyLevelService } from './society-level.service';
import { SocietyLevelEntity } from './entities/society-level.entity';
import { MasterAuditService } from 'src/audit/audit-master.service';
import { MasterAuditLog } from 'src/audit/audit-master.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([SocietyLevelEntity,MasterAuditLog]),
  ],
  controllers: [SocietyLevelController],
  providers: [SocietyLevelService, ConfigService,MasterAuditService],
  exports: [SocietyLevelService],
})
export class SocietyLevelModule implements OnModuleInit {
  constructor(private readonly configService: ConfigService) {}

  onModuleInit() {
    Logger.log(
      `MenuModule initialized with PostgreSQL`,
      'MenuModule',
    );
  }
}
