import { Injectable, HttpException, Logger } from '@nestjs/common';
import axios, { AxiosHeaders } from 'axios';

@Injectable()
export class MicroserviceClientService {
  private readonly logger = new Logger(MicroserviceClientService.name);

  async callService(
    method: string,
    url: string,
    data?: any,
    headers?: AxiosHeaders,
  ) {
    try {
      this.logger.log(`Forwarding → ${method.toUpperCase()} ${url}`);

      const response = await axios({
        method,
        url,
        data: data || {},
        headers: headers || { 'Content-Type': 'application/json' },
        validateStatus: () => true,
      });

      return response.data;
    } catch (error: any) {
      this.logger.error(
        `[Axios Error] ${error.response?.status} → ${
          error.response?.data || error.message
        }`,
      );
      throw new HttpException(
        error.response?.data || 'Service Communication Failed',
        error.response?.status || 500,
      );
    }
  }
}
