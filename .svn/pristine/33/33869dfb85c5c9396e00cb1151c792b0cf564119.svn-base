import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config'; // 👈 Add ConfigService here
import { JwtModule } from '@nestjs/jwt';
import { CacheModule } from '@nestjs/cache-manager';
import { DatabaseModule } from './config/database.module';
import { SocietyLevelModule } from './society-level/society-level.module';
import { AmenityModule } from './amenities/amenities.module';
import { FacilitiesMasterModule } from './facilities-master/facilities-master.module';
import { ServicesMasterModule } from './services-master/services-master.module';
import { PackageMasterModule } from './package-master/package-master.module'; import { AuthGuard, PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './common/security/jwt.strategy';
import { APP_GUARD } from '@nestjs/core';
import { AppAuthGuard } from './common/security/auth.guard';
import { AppController } from './app.controller';
import { CommuteModule } from './commute-service/commuteService.module';
import { AppService } from './app.service';
import { GencodeMasterModule } from './gencode-master/gencode-master.module';
import { StateMasterModule } from './state-master/state-master.module';
import { DistrictMasterModule } from './district-master/district-master.module';


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      expandVariables: true,
      cache: true,
    }),

    PassportModule.register({ defaultStrategy: 'jwt' }),

    CacheModule.register({ isGlobal: true }),

    DatabaseModule,
    SocietyLevelModule,
    FacilitiesMasterModule,
 CommuteModule,
    AmenityModule,
    ServicesMasterModule,
    PackageMasterModule,
    GencodeMasterModule,
    StateMasterModule,
    DistrictMasterModule

  ],
  providers: [
    JwtStrategy,
    AppService,
    // {
    //   provide: APP_GUARD,
    //   useClass: AuthGuard('jwt'),
    // },
    // {
    //   provide: APP_GUARD,
    //   useClass: AppAuthGuard,
    // },
  ],
  controllers: [AppController],
})
export class AppModule { }
