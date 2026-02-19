import { All, Body, Controller, Req } from '@nestjs/common';
import { Request } from 'express';
import { MicroserviceClientService } from '../core/microservice-client.service';
import { SERVICE_MAP } from '../common/constants/service-map.constant';
import { AxiosHeaders } from 'axios';

@Controller('api/v1')
export class GatewayController {
  constructor(private readonly client: MicroserviceClientService) {}

  @All(':service/*')
  async forward(@Req() req: Request, @Body() body: any) {
    const { service } = req.params;
    const baseUrl = SERVICE_MAP[service];

    if (!baseUrl) {
      return { status: 404, message: 'Service Not Found' };
    }

    // Do NOT remove /api/v1 prefix since microservice expects it
    const targetUrl = `${baseUrl}${req.originalUrl}`;

    console.log(`[Gateway] Forwarding ${req.method} → ${targetUrl}`);
    console.log(`[Gateway] Body:`, body);

    // Forward only necessary headers
    const headers = new AxiosHeaders();
    const forwardHeaders = ['authorization', 'content-type', 'accept'];
    forwardHeaders.forEach((key) => {
      const value = req.headers[key];
      if (value && typeof value === 'string') {
        headers.set(key, value);
      }
    });
    if (!headers.has('content-type') && ['POST', 'PUT', 'PATCH'].includes(req.method)) {
      headers.set('Content-Type', 'application/json');
    }

    return this.client.callService(
      req.method.toLowerCase(),
      targetUrl,
      body || {},
      headers,
    );
  }
}
