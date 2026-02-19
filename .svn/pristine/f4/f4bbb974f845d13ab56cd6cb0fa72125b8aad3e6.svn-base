import {
  BadRequestException,
  HttpException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { servicesReqMapper } from './mappers/services-master.request.mapper';
import { CreateServicesMasterDto } from './dto/create-services-master.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { ServicesMasterEntity } from './entities/services-master.entity';
import { Repository } from 'typeorm';
import { SERVICES } from 'src/common/messages/specific.msg';
import { QueryServiceMasterDto } from './dto/query-services-master.dto';
import { servicesMasterResponseMapper } from './mappers/services-master.response.mapper';
import { isUUID } from 'class-validator';
import { UpdateServiceMasterDto } from './dto/update-services-master.dto';
import { MasterAuditService } from 'src/audit/audit-master.service';

@Injectable()
export class ServicesMasterService {
  private readonly logger = new Logger(ServicesMasterService.name);

  constructor(
    private readonly masterAuditLogService: MasterAuditService,
    @InjectRepository(ServicesMasterEntity)
    private readonly sqlRepo?: Repository<ServicesMasterEntity>,
  ) {}

  executeByActionType(type: string, ...args: any[]) {
    const methodMap: Record<string, Function> = {
      create: this._createService.bind(this),
      findAll: this._findAllSql.bind(this),
      findOne: this._findOneSql.bind(this),
      update: this._updateSql.bind(this),
      remove: this._removeSql.bind(this),
    };

    const method = methodMap[type];
    if (!method) throw new Error(`Invalid function: ${type}`);
    return method(...args);
  }

  async _createService(data: CreateServicesMasterDto, req: any) {
    const mappedEntity = servicesReqMapper(data);
    try {
      const entity = this.sqlRepo!.create({
        ...mappedEntity,
        created_by: '550e8400-e29b-41d4-a716-446655440000',
      });
      const saved = await this.sqlRepo!.save(entity);

      //  AUDIT (Non-blocking)

      try {
        await this.masterAuditLogService.auditLog({
          tableName: 'services_master',
          recordId: saved.service_id,
          action: 'CREATE',
          newData: saved,
          changedBy: req.user?.userId,
          ipAddress: req.ip ?? null,
          platform: req.headers['user-agent'] ?? null,
        });
      } catch (auditErr) {
        this.logger.warn('Audit log failed (CREATE)', auditErr);
      }

      return { message: SERVICES.SUCCESS.SERVICE_CREATED };
    } catch (error) {
      this.logger.error({
        error: error.message,
        stack: error.stack,
        payload: data,
      });
      throw new InternalServerErrorException(SERVICES.ERRORS.CREATE_FAILED);
    }
  }

  async _findAllSql(query: QueryServiceMasterDto) {
    try {
      const hasQuery =
        query.search ||
        query.page ||
        query.limit ||
        query.sortBy ||
        query.sortOrder;

      const queryBuilder = this.sqlRepo!.createQueryBuilder('services_master');

      if (query.search) {
        queryBuilder.andWhere('services_master.service_name ILIKE :s', {
          s: `%${query.search}%`,
        });
      }

      // Case 1: No query params → return ALL
      if (!hasQuery) {
        const data = await queryBuilder.getMany();
        let finaldata = data.map(servicesMasterResponseMapper);
        return {
          page: null,
          limit: null,
          total: data.length,
          totalPages: 1,
          data: finaldata,
          message: SERVICES.SUCCESS.SERVICE_FETCHED,
        };
      }

      // Case 2: Query params present → paginate
      const page = Number(query.page) || 1;
      const limit = Number(query.limit) || 10;
      const sortBy = query.sortBy || 'DESC';
      const sortOrder = query.sortOrder || 'DESC';
      const skip = (page - 1) * limit;

      queryBuilder
        .orderBy(`services_master.${sortBy}`, sortOrder as 'ASC' | 'DESC')
        .skip(skip)
        .take(limit);

      const [data, total] = await queryBuilder.getManyAndCount();
      let finaldata = data.map(servicesMasterResponseMapper);

      return {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        data: finaldata,
        message: SERVICES.SUCCESS.SERVICE_FETCHED,
      };
    } catch (error) {
      this.logger.error({
        error: error.message,
        stack: error.stack,
        payload: query,
      });
      throw new InternalServerErrorException(SERVICES.ERRORS.FETCH_FAILED);
    }
  }

  async _findOneSql(id: string) {
    if (!isUUID(id)) {
      throw new BadRequestException(SERVICES.ERRORS.INVALID_FACILITY_ID);
    }
    try {
      const facility = await this.sqlRepo!.findOne({
        where: { service_id: id },
      });
      if (!facility) {
        throw new NotFoundException(SERVICES.ERRORS.FACILITY_NOT_FOUND);
      }
      let data = servicesMasterResponseMapper(facility);
      return { ...data, message: SERVICES.SUCCESS.SERVICE_FETCHED };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      this.logger.error({
        error: error.message,
        stack: error.stack,
        payload: id,
      });
      throw new InternalServerErrorException(SERVICES.ERRORS.FETCH_FAILED);
    }
  }

//   async _updateSql(id: string, data: UpdateServiceMasterDto) {
//     try {
//       //Should not update these values.
//       delete (data as any).createdBy;
//       delete (data as any).createdAt;

//       const mappedEntity = servicesReqMapper(data);

//       const isPresent = await this._findOneSql(id);

//       if (!isPresent) {
//         throw new NotFoundException(SERVICES.ERRORS.FACILITY_NOT_FOUND);
//       }
//       const result = await this.sqlRepo!.update(id, {
//         ...mappedEntity,
//         updated_by: 'e7b1c2d4-8a9f-4d8a-bb10-123456789abc',
//       });
//       const updatedData = await this._findOneSql(id);
//       return { ...updatedData, message: SERVICES.SUCCESS.SERVICE_UPDATED };
//     } catch (error) {
//       if (error instanceof HttpException) {
//         throw error;
//       }
//       this.logger.error({
//         error: error.message,
//         stack: error.stack,
//         payload: id,
//         data,
//       });
//       throw new InternalServerErrorException(SERVICES.ERRORS.UPDATE_FAILED);
//     }
//   }

async _updateSql(id: string, data: UpdateServiceMasterDto, req: any) {
  try {
    // Should not update these values.
    delete (data as any).createdBy;
    delete (data as any).createdAt;

    const mappedEntity = servicesReqMapper(data);

    // Existing logic
    const isPresent = await this._findOneSql(id);

    if (!isPresent) {
      throw new NotFoundException(SERVICES.ERRORS.FACILITY_NOT_FOUND);
    }

    const oldData = { ...isPresent };

    await this.sqlRepo!.update(id, {
      ...mappedEntity,
      updated_by: 'e7b1c2d4-8a9f-4d8a-bb10-123456789abc',
    });

    const updatedData = await this._findOneSql(id);

    // =========================
    // AUDIT (Non-blocking)
    // =========================
    try {
      await this.masterAuditLogService.auditLog({
        tableName: 'services_master',
        recordId: id,
        action: 'UPDATE',

        oldData,
        newData: updatedData,

        changedBy: req.user?.userId,
        ipAddress: req.ip ?? null,
        platform: req.headers['user-agent'] ?? null,
      });
    } catch (auditErr) {
      this.logger.warn('Audit log failed (UPDATE)', auditErr);
    }

    return {
      ...updatedData,
      message: SERVICES.SUCCESS.SERVICE_UPDATED,
    };
  } catch (error) {
    if (error instanceof HttpException) {
      throw error;
    }

    this.logger.error({
      error: error.message,
      stack: error.stack,
      payload: { id, data },
    });

    throw new InternalServerErrorException(SERVICES.ERRORS.UPDATE_FAILED);
  }
}


//   async _removeSql(id: string) {
//     try {
//       await this._findOneSql(id);

//       await this.sqlRepo!.update({ service_id: id }, { is_deleted: true });

//       return { message: SERVICES.SUCCESS.SERVICE_DELETED };
//     } catch (error) {
//       if (error instanceof HttpException) {
//         throw error;
//       }

//       // Unexpected / DB errors → log
//       this.logger.error({
//         error: error.message,
//         stack: error.stack,
//         payload: id,
//       });

//       throw new InternalServerErrorException(SERVICES.ERRORS.DELETE_FAILED);
//     }
//   }

async _removeSql(id: string, req: any) {
  try {
    // Existing logic
    const oldData = await this._findOneSql(id);

    await this.sqlRepo!.update(
      { service_id: id },
      { is_deleted: true },
    );

    // =========================
    // AUDIT (Non-blocking)
    // =========================
    try {
      await this.masterAuditLogService.auditLog({
        tableName: 'services_master',
        recordId: id,
        action: 'DELETE',

        oldData,
        newData: null,

        changedBy: req.user?.userId,
        ipAddress: req.ip ?? null,
        platform: req.headers['user-agent'] ?? null,
      });
    } catch (auditErr) {
      this.logger.warn('Audit log failed (DELETE)', auditErr);
    }

    return { message: SERVICES.SUCCESS.SERVICE_DELETED };
  } catch (error) {
    if (error instanceof HttpException) {
      throw error;
    }

    this.logger.error({
      error: error.message,
      stack: error.stack,
      payload: id,
    });

    throw new InternalServerErrorException(SERVICES.ERRORS.DELETE_FAILED);
  }
}

}
