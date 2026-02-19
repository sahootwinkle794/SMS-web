import {
  BadRequestException,
  HttpException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PackageMasterSql } from './entities/package-master.entities';
import { Repository } from 'typeorm';
import { CreatePackageMasterDto } from './dto/create-package-master.dto';
import { QueryPackageMasterDto } from './dto/query-package-master.dto';
import { isUUID } from 'class-validator';
import { UpdatePackageMasterDto } from './dto/update-package-master.dto';
import { packageReqMapper } from './mappers/package-master.request.mapper';
import { PACKAGE } from 'src/common/messages/specific.msg';
import { packageResMapper } from './mappers/package-master.response.mapper';
import { MasterAuditService } from 'src/audit/audit-master.service';

@Injectable()
export class PackageMasterService {
  private readonly logger = new Logger(PackageMasterService.name);

  constructor(
    private readonly masterAuditLogService: MasterAuditService,
    @InjectRepository(PackageMasterSql)
    private readonly sqlRepo?: Repository<PackageMasterSql>,
  ) {}

  executeByActionType(fn: string, ...args: any[]) {
    const methodMap: Record<string, Function> = {
      create: this._createFacilitySql.bind(this),
      findAll: this._findAllSql.bind(this),
      findOne: this._findOneSql.bind(this),
      update: this._updateSql.bind(this),
      remove: this._removeUserSql.bind(this),
    };

    const method = methodMap[fn];
    if (!method) throw new Error(`Invalid function: ${fn}`);
    return method(...args);
  }

  /** Create facility */
  async _createFacilitySql(data: CreatePackageMasterDto, req: any) {
    const mappedEntity = packageReqMapper(data);

    try {
      const entity = this.sqlRepo!.create({
        ...mappedEntity,
        created_by: '550e8400-e29b-41d4-a716-446655440000',
      });

      const saved = await this.sqlRepo!.save(entity);

      // =========================
      // AUDIT (Non-blocking)
      // =========================
      try {
        await this.masterAuditLogService.auditLog({
          tableName: 'package_master',
          recordId: saved.package_id,
          action: 'CREATE',

          newData: saved,

          changedBy: req?.user?.userId || null,
          ipAddress: req?.ip || null,
          platform: req?.headers['user-agent'] || null,
        });
      } catch (auditErr) {
        this.logger.warn('Audit log failed (PACKAGE CREATE)', auditErr);
      }

      return { message: PACKAGE.SUCCESS.PACKAGE_CREATED };
    } catch (error) {
      this.logger.error({
        error: error.message,
        stack: error.stack,
        payload: data,
      });

      throw new InternalServerErrorException(PACKAGE.ERRORS.CREATE_FAILED);
    }
  }

  /** Get Facilities with Pagination & Filter */
  private async _findAllSql(query: QueryPackageMasterDto) {
    try {
      const hasQuery =
        query.search ||
        query.page ||
        query.limit ||
        query.sortBy ||
        query.sortOrder;

      const queryBuilder = this.sqlRepo!.createQueryBuilder('package_master');

      if (query.search) {
        queryBuilder.andWhere('package_master.package_name ILIKE :s', {
          s: `%${query.search}%`,
        });
      }

      // Case 1: No query params → return ALL
      if (!hasQuery) {
        const data = await queryBuilder.getMany();
        let finaldata = data.map(packageResMapper);
        return {
          page: null,
          limit: null,
          total: data.length,
          totalPages: 1,
          data: finaldata,
          message: PACKAGE.SUCCESS.PACKAGE_FETCHED,
        };
      }

      // Case 2: Query params present → paginate
      const page = Number(query.page) || 1;
      const limit = Number(query.limit) || 10;
      const sortBy = query.sortBy || 'DESC';
      const sortOrder = query.sortOrder || 'DESC';
      const skip = (page - 1) * limit;

      queryBuilder
        .orderBy(`package_master.${sortBy}`, sortOrder as 'ASC' | 'DESC')
        .skip(skip)
        .take(limit);

      const [data, total] = await queryBuilder.getManyAndCount();
      let finaldata = data.map(packageResMapper);

      return {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        data: finaldata,
        message: PACKAGE.SUCCESS.PACKAGE_FETCHED,
      };
    } catch (error) {
      this.logger.error({
        error: error.message,
        stack: error.stack,
        payload: query,
      });
      throw new InternalServerErrorException(PACKAGE.ERRORS.FETCH_FAILED);
    }
  }

  /** Find one by id */
  async _findOneSql(id: string) {
    if (!isUUID(id)) {
      throw new BadRequestException(PACKAGE.ERRORS.INVALID_PACKAGE_ID);
    }
    try {
      const pkg = await this.sqlRepo!.findOne({ where: { package_id: id } });
      if (!pkg) {
        throw new NotFoundException(PACKAGE.ERRORS.PACKAGE_NOT_FOUND);
      }
      let data = packageResMapper(pkg);
      return { ...data, message: PACKAGE.SUCCESS.PACKAGE_FETCHED };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      this.logger.error({
        error: error.message,
        stack: error.stack,
        payload: id,
      });
      throw new InternalServerErrorException(PACKAGE.ERRORS.FETCH_FAILED);
    }
  }

  /** Update facility */
 async _updateSql(id: string, data: UpdatePackageMasterDto, req: any) {
  try {
    //Should not update these values.
    delete (data as any).createdBy;
    delete (data as any).createdAt;

    const mappedEntity = packageReqMapper(data);

    const isPresent = await this._findOneSql(id);

    if (!isPresent) {
      throw new NotFoundException(PACKAGE.ERRORS.PACKAGE_NOT_FOUND);
    }

    // Save old data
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
        tableName: 'package_master',
        recordId: id,
        action: 'UPDATE',

        oldData,
        newData: updatedData,

        changedBy: req?.user?.userId || null,
        ipAddress: req?.ip || null,
        platform: req?.headers['user-agent'] || null,
      });
    } catch (auditErr) {
      this.logger.warn('Audit log failed (PACKAGE UPDATE)', auditErr);
    }

    return {
      ...updatedData,
      message: PACKAGE.SUCCESS.PACKAGE_UPDATED,
    };
  } catch (error) {
    if (error instanceof HttpException) {
      throw error;
    }

    this.logger.error({
      error: error.message,
      stack: error.stack,
      payload: id,
      data,
    });

    throw new InternalServerErrorException(PACKAGE.ERRORS.UPDATE_FAILED);
  }
}


  /** Delete facility */
async _removeUserSql(id: string, req: any) {
  try {
    const existing = await this._findOneSql(id);

    await this.sqlRepo!.update(
      { package_id: id },
      { status: 2 },
    );

    // =========================
    // AUDIT (Non-blocking)
    // =========================
    try {
      await this.masterAuditLogService.auditLog({
        tableName: 'package_master',
        recordId: id,
        action: 'DELETE',

        oldData: existing,
        newData: null,

        changedBy: req?.user?.userId || null,
        ipAddress: req?.ip || null,
        platform: req?.headers['user-agent'] || null,
      });
    } catch (auditErr) {
      this.logger.warn('Audit log failed (PACKAGE DELETE)', auditErr);
    }

    return { message: PACKAGE.SUCCESS.PACKAGE_DELETED };
  } catch (error) {
    if (error instanceof HttpException) {
      throw error;
    }

    this.logger.error({
      error: error.message,
      stack: error.stack,
      payload: id,
    });

    throw new InternalServerErrorException(PACKAGE.ERRORS.DELETE_FAILED);
  }
}

}
