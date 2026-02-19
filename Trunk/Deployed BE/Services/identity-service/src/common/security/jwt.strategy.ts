import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { readFileSync } from 'fs';
import { join } from 'path';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    console.log(' Loading JWT Strategy (RS256)...');

    // const publicKey = process.env.JWT_PUBLIC_KEY;
     const publicKeyPath =
      process.env.JWT_PUBLIC_KEY_PATH ||
      join(process.cwd(), 'keys', 'jwt-public.pem');

    const publicKey = readFileSync(publicKeyPath, 'utf8');

    if (!publicKey) {
      console.error('JWT_PUBLIC_KEY is missing!');
      throw new Error('JWT_PUBLIC_KEY environment variable is not set');
    }

    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: publicKey,
      algorithms: ['RS256'],
      issuer: process.env.JWT_ISSUER || 'sms-identity',
      audience: process.env.JWT_AUDIENCE || 'sms-api',
      ignoreExpiration: false,
    });
  }

  async validate(payload: any) {
    console.log('🟢 JWT Payload:', payload);

    if (!payload?.sub) {
      console.log('-------------')
      throw new UnauthorizedException('Invalid token payload');
    }

    /**
     * This object becomes `req.user`
     */
    return {
      userId: payload.sub,
      mobile: payload.mobile,
      role: payload.role,
      roleUnqId: payload.roleUnqId,
      societyId: payload.societyId,
      permissions: payload.permissions ?? [],
    };
  }
}
