import {
  BadRequestException,
  HttpException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import { GencodeMasterEntity } from './entities/gencode-master.entities';
import { CreateGencodeMasterDto } from './dto/create-gencode-master.dto';
import { gencodeReqMapper } from './mappers/gencode-master.request.mapper';
import { isUUID } from 'class-validator';
import { gencodeResMapper } from './mappers/gencode-master.response.mapper';
import { UpdateGencodeMasterDto } from './dto/update-gencode-master.dto';
import { GENCODE } from 'src/common/messages/specific.msg';
import { MasterAuditService } from 'src/audit/audit-master.service';

@Injectable()
export class GencodeMasterService {
  private readonly logger = new Logger(GencodeMasterService.name);

  constructor(
    private readonly masterAuditLogService: MasterAuditService,
    @InjectRepository(GencodeMasterEntity)
    private readonly sqlRepo?: Repository<GencodeMasterEntity>,
  ) {}

  executeByActionType(fn: string, ...args: any[]) {
    const methodMap: Record<string, Function> = {
      create: this._createGencodeSql.bind(this),
      findAll: this._findByGroupCodeSql.bind(this),
      findOne: this._findOneSql.bind(this),
      update: this._updateSql.bind(this),
      remove: this._removeSql.bind(this),
    };

    const method = methodMap[fn];
    if (!method) throw new Error(`Invalid function: ${fn}`);
    return method(...args);
  }

  /** Create gencode */
  async _createGencodeSql(data: CreateGencodeMasterDto, req: any) {
    const mappedEntity = gencodeReqMapper(data);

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
          tableName: 'gencode_master',
          recordId: saved.id,
          action: 'CREATE',

          newData: saved,

          changedBy: req.user?.userId,
          ipAddress: req.ip ?? null,
          platform: req.headers['user-agent'] ?? null,
        });
      } catch (auditErr) {
        this.logger.warn('Audit log failed (GENCODE CREATE)', auditErr);
      }

      return { message: GENCODE.SUCCESS.GENCODE_CREATED };
    } catch (error) {
      this.logger.error({
        error: error.message,
        stack: error.stack,
        payload: data,
      });

      throw new InternalServerErrorException(GENCODE.ERRORS.CREATE_FAILED);
    }
  }

  /** Find gencodes by group code (for dropdowns) */
  async _findByGroupCodeSql(groupCode?: string) {
    try {
      let gencodes;

      // groupCode not sent → show all data
      if (!groupCode) {
        gencodes = await this.sqlRepo!.find({
          // where: { status: 1 },
          order: { name: 'ASC' },
        });
      }
      // groupCode sent → validate & filter
      else {
        if (typeof groupCode !== 'string') {
          throw new BadRequestException(GENCODE.ERRORS.INVALID_GENCODE_ID);
        }

        gencodes = await this.sqlRepo!.find({
          where: {
            group_code: groupCode,
            // status: 1
          },
          order: { name: 'ASC' },
        });
      }

      const data = gencodes.map(gencodeResMapper);

      return { data, message: GENCODE.SUCCESS.GENCODE_FETCHED };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }

      this.logger.error({
        error: error.message,
        stack: error.stack,
        payload: groupCode,
      });

      throw new InternalServerErrorException(GENCODE.ERRORS.FETCH_FAILED);
    }
  }

  /** Find one gencode by id (Admin use) */
  async _findOneSql(id: string) {
    if (!isUUID(id)) {
      throw new BadRequestException(GENCODE.ERRORS.INVALID_GENCODE_ID);
    }

    try {
      const gencode = await this.sqlRepo!.findOne({ where: { id } });

      if (!gencode) {
        throw new NotFoundException(GENCODE.ERRORS.GENCODE_NOT_FOUND);
      }

      const data = gencodeResMapper(gencode);

      return { ...data, message: GENCODE.SUCCESS.GENCODE_FETCHED };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }

      this.logger.error({
        error: error.message,
        stack: error.stack,
        payload: id,
      });

      throw new InternalServerErrorException(GENCODE.ERRORS.FETCH_FAILED);
    }
  }

  /** Update gencode */
  async _updateSql(id: string, data: UpdateGencodeMasterDto, req: any) {
    try {
      //Should not update these values.
      delete (data as any).createdBy;
      delete (data as any).createdAt;

      const mappedEntity = gencodeReqMapper(data);

      const isPresent = await this._findOneSql(id);

      if (!isPresent) {
        throw new NotFoundException(GENCODE.ERRORS.GENCODE_NOT_FOUND);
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
          tableName: 'gencode_master',
          recordId: id,
          action: 'UPDATE',

          oldData,
          newData: updatedData,

          changedBy: req.user?.userId,
          ipAddress: req.ip ?? null,
          platform: req.headers['user-agent'] ?? null,
        });
      } catch (auditErr) {
        this.logger.warn('Audit log failed (GENCODE UPDATE)', auditErr);
      }

      return {
        ...updatedData,
        message: GENCODE.SUCCESS.GENCODE_UPDATED,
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

      throw new InternalServerErrorException(GENCODE.ERRORS.UPDATE_FAILED);
    }
  }

  /** Delete gencode */
async _removeSql(id: string, req: any) {
  try {
    const existing = await this._findOneSql(id);

    await this.sqlRepo!.update({ id }, { status: 2 });

    // =========================
    // AUDIT (Non-blocking)
    // =========================
    try {
      await this.masterAuditLogService.auditLog({
        tableName: 'gencode_master',
        recordId: id,
        action: 'DELETE',

        oldData: existing,
        newData: null,

        changedBy: req.user?.userId,
        ipAddress: req.ip ?? null,
        platform: req.headers['user-agent'] ?? null,
      });
    } catch (auditErr) {
      this.logger.warn('Audit log failed (GENCODE DELETE)', auditErr);
    }

    return { message: GENCODE.SUCCESS.GENCODE_DELETED };
  } catch (error) {
    if (error instanceof HttpException) {
      throw error;
    }

    this.logger.error({
      error: error.message,
      stack: error.stack,
      payload: id,
    });

    throw new InternalServerErrorException(GENCODE.ERRORS.DELETE_FAILED);
  }
}

}
