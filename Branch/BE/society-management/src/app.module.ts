import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config'; // 👈 Add ConfigService here
import { CacheModule } from '@nestjs/cache-manager';
import { DatabaseModule } from './config/database.module';
import { AuthGuard, PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './common/auth/jwt.strategy';
import { APP_GUARD } from '@nestjs/core';
import { AppAuthGuard } from './common/auth/auth.guard';
import { AppController } from './app.controller';
import { CommuteModule } from './commute-service/commuteService.module';
import { AppService } from './app.service';
import { SocietyDetailsModule } from './society-details/society-details.module';
import { UserSocietyMapModule } from './user-society-map/user-society-map.module';
import { AmenityTierCategoryMapModule } from './amenity-tier-category-map/amenity-tier-category-map.module';
import { CategoryAmenityMapModule } from './category-amenity-map/category-amenity-map.module';
import { PackageTierMapModule } from './package-tier-map/package-tier-map.module';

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
    CommuteModule,
    SocietyDetailsModule,
    UserSocietyMapModule,
    AmenityTierCategoryMapModule,
    CategoryAmenityMapModule,
    PackageTierMapModule
  ],
  providers: [
    JwtStrategy,
    AppService,
    {
      provide: APP_GUARD,
      useClass: AuthGuard('jwt'),
    },
    {
      provide: APP_GUARD,
      useClass: AppAuthGuard,
    },
  ],
  controllers: [AppController],
})
export class AppModule {}
