


import { Module, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SocietySetupDetailsEntity } from './entities/society-details.entity';
import { SocietyDetailsController } from './society-details.controller';
import { SocietyDetailsService } from './society-details.service';


@Module({
  imports: [
    TypeOrmModule.forFeature([SocietySetupDetailsEntity]),
  ],
  controllers: [SocietyDetailsController],
  providers: [SocietyDetailsService, ConfigService],
  exports: [SocietyDetailsService],
})
export class SocietyDetailsModule implements OnModuleInit {
  constructor(private readonly configService: ConfigService) {}

  onModuleInit() {
    Logger.log(
      `Society Details Module initialized with PostgreSQL`,
      'Society Details Module',
    );
  }
}
