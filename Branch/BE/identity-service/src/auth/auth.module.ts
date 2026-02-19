import { Module, DynamicModule, Logger } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService, ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';

import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtStrategy } from '../common/security/jwt.strategy';
import { UsersModule } from '../users/users.module';

import { OtpEntity } from './entities/otp.entity';
import { OtpMongo, OtpMongoSchema } from './entities/otp.mongo.schema';
import { UserMongo, UserMongoSchema } from '../users/entities/user.mongo.schema';
import { UserSqlEntity } from '../users/entities/user.sql.entity';

@Module({})
export class AuthModule {
  static register(): DynamicModule {
    const config = new ConfigService();
    const dbType = config.get('DATABASE_TYPE');

    Logger.log(
      `AuthModule registering with DB=${dbType}`,
      'AuthModule'
    );

    const imports = [
      ConfigModule,
      UsersModule.register(),  // Use dynamic UsersModule
      JwtModule.registerAsync({
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: async (config: ConfigService) => ({
          secret: config.get<string>('JWT_SECRET'),
          signOptions: {
            expiresIn: config.get('JWT_EXPIRES_IN') || '3600s',
          },
        }),
      }),
    ];

    if (dbType === 'mongo') {
      imports.push(
        MongooseModule.forFeature([
          { name: UserMongo.name, schema: UserMongoSchema },
          { name: OtpMongo.name, schema: OtpMongoSchema },
        ])
      );
    } else {
      imports.push(
        TypeOrmModule.forFeature([UserSqlEntity, OtpEntity])
      );
    }

    return {
      module: AuthModule,
      imports,
      providers: [AuthService, JwtStrategy, ConfigService],
      controllers: [AuthController],
      exports: [AuthService],
    };
  }
}
