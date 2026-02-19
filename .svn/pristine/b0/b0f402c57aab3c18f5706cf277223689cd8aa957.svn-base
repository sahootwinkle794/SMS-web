import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
  Optional,
} from '@nestjs/common';
import { societyLevelMapperSql } from './mappers/society-level.request.mapper';
import { societyLevelResponseMapper } from './mappers/society-level.response.mapper';
import { CreateSocietyLevelDto } from './dto/create-society-lvl.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { SocietyLevelEntity } from './entities/society-level.entity';
import { Repository } from 'typeorm';
import { UpdateSocietyLevelDto } from './dto/update-society-lvl.dto';
import { SOCIETY_LEVEL } from 'src/common/messages/specific.msg';
import { QuerySocietyLevelDto } from './dto/query-society-lvl.dto';
import { MasterAuditService } from 'src/audit/audit-master.service';

@Injectable()
export class SocietyLevelService {
  private readonly logger = new Logger(SocietyLevelService.name);

  constructor(
    private readonly masterAuditLogService : MasterAuditService,
    @Optional()
    @InjectRepository(SocietyLevelEntity)
    private readonly sqlRepo: Repository<SocietyLevelEntity>,
  ) {}

  async executeByDBType(fn: string, ...args: any[]) {
    const methodMap: Record<string, Function> = {
      create: this._createSql.bind(this),
      update: this._updateSql.bind(this),
      getAll: this._getAllSql.bind(this),
      getById: this._getByIdSql.bind(this),
      delete: this._deleteSql.bind(this),
    };

    const method = methodMap[fn];
    if (!method) throw new Error(`Invalid function: ${fn}`);

    return method(...args);
  }

  /* ---------- GET BY ID ---------- */
  async _getByIdSql(societyLevelId: string) {
    try {
      const entity = await this.sqlRepo.findOne({
        where: { societyLevelId, isDeleted: false },
      });

      if (!entity) {
        throw new NotFoundException(SOCIETY_LEVEL.ERRORS.NOT_FOUND);
      }

      return {
        data: societyLevelResponseMapper(entity),
        message: SOCIETY_LEVEL.SUCCESS.FETCHED,
      };
    } catch (error) {
      this.logger.error({
        error: error.message,
        stack: error.stack,
        societyLevelId,
      });
      throw new InternalServerErrorException(
        SOCIETY_LEVEL.ERRORS.FETCH_ONE_FAILED,
      );
    }
  }

  /* ---------- GET ALL (PAGINATED) ---------- */
  async _getAllSql(query: QuerySocietyLevelDto) {
    try {
      const qb = this.sqlRepo.createQueryBuilder('sl');
      qb.where('sl.isDeleted = false');

      if (query.isActive !== undefined) {
        qb.andWhere('sl.isActive = :isActive', { isActive: query.isActive });
      }

      if (query.search) {
        qb.andWhere(
          '(sl.levelName ILIKE :s OR sl.levelCode ILIKE :s)',
          { s: `%${query.search}%` },
        );
      }

      const allowedSortFields = ['createdAt', 'displayOrder', 'levelName'];
      const sortBy = query.sortBy ?? 'createdAt';
      const sortOrder = query.sortOrder ?? 'DESC';

      if (!allowedSortFields.includes(sortBy)) {
        throw new BadRequestException('Invalid sortBy field');
      }

      const page = Number(query.page) || 1;
      const limit = Number(query.limit) || 10;
      const skip = (page - 1) * limit;

      qb.orderBy(`sl.${sortBy}`, sortOrder)
        .skip(skip)
        .take(limit);

      const [rows, total] = await qb.getManyAndCount();

      return {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        data: rows.map(societyLevelResponseMapper),
        message: SOCIETY_LEVEL.SUCCESS.FETCHED,
      };
    } catch (error) {
      this.logger.error({
        error: error.message,
        stack: error.stack,
        payload: query,
      });
      throw new InternalServerErrorException(
        SOCIETY_LEVEL.ERRORS.FETCH_FAILED,
      );
    }
  }

  /* ---------- CREATE ---------- */
 private async _createSql(dto: CreateSocietyLevelDto, req: any) {
  try {
    const entity = this.sqlRepo.create({
      ...societyLevelMapperSql(dto),
      createdBy: '550e8400-e29b-41d4-a716-446655440000',
    });

    const saved = await this.sqlRepo.save(entity);

    // =========================
    // AUDIT (Non-blocking)
    // =========================
    try {
      await this.masterAuditLogService.auditLog({
        tableName: 'society_level_master',
        recordId: saved.societyLevelId,
        action: 'CREATE',

        newData: saved,

        changedBy: req?.user?.userId || null,
        ipAddress: req?.ip || null,
        platform: req?.headers['user-agent'] || null,
      });
    } catch (auditErr) {
      this.logger.warn('Audit log failed (SOCIETY LEVEL CREATE)', auditErr);
    }

    return {
      data: societyLevelResponseMapper(saved),
      message: SOCIETY_LEVEL.SUCCESS.CREATED,
    };
  } catch (error) {
    this.logger.error({
      error: error.message,
      stack: error.stack,
      payload: dto,
    });

    if (error.code === '23505') {
      throw new BadRequestException(SOCIETY_LEVEL.ERRORS.DUPLICATE_CODE);
    }

    throw new InternalServerErrorException(
      SOCIETY_LEVEL.ERRORS.CREATE_FAILED,
    );
  }
}


  /* ---------- UPDATE ---------- */
 private async _updateSql(
  societyLevelId: string,
  dto: UpdateSocietyLevelDto,
  req: any,
) {
  try {
    const entity = await this.sqlRepo.findOne({
      where: { societyLevelId, isDeleted: false },
    });

    if (!entity) {
      throw new NotFoundException(SOCIETY_LEVEL.ERRORS.NOT_FOUND);
    }

    // Save old data
    const oldData = { ...entity };

    if (dto.levelCode !== undefined) entity.levelCode = dto.levelCode;
    if (dto.levelName !== undefined) entity.levelName = dto.levelName;
    if (dto.description !== undefined) entity.description = dto.description;
    if (dto.ruleDefinition !== undefined)
      entity.ruleDefinition = dto.ruleDefinition;
    if (dto.displayOrder !== undefined)
      entity.displayOrder = dto.displayOrder;
    if (dto.isActive !== undefined) entity.isActive = dto.isActive;

    entity.updatedBy = '550e8400-e29b-41d4-a716-446655440000';

    const saved = await this.sqlRepo.save(entity);

    // =========================
    // AUDIT (Non-blocking)
    // =========================
    try {
      await this.masterAuditLogService.auditLog({
        tableName: 'society_level_master',
        recordId: societyLevelId,
        action: 'UPDATE',

        oldData,
        newData: saved,

        changedBy: req?.user?.userId || null,
        ipAddress: req?.ip || null,
        platform: req?.headers['user-agent'] || null,
      });
    } catch (auditErr) {
      this.logger.warn('Audit log failed (SOCIETY LEVEL UPDATE)', auditErr);
    }

    return {
      data: societyLevelResponseMapper(saved),
      message: SOCIETY_LEVEL.SUCCESS.UPDATED,
    };
  } catch (error) {
    this.logger.error({
      error: error.message,
      stack: error.stack,
      societyLevelId,
      payload: dto,
    });

    if (error.code === '23505') {
      throw new BadRequestException(SOCIETY_LEVEL.ERRORS.DUPLICATE_CODE);
    }

    throw new InternalServerErrorException(
      SOCIETY_LEVEL.ERRORS.UPDATE_FAILED,
    );
  }
}


  /* ---------- DELETE ---------- */
  async _deleteSql(societyLevelId: string, deletedBy: string, req: any) {
  try {
    const entity = await this.sqlRepo.findOne({
      where: { societyLevelId, isDeleted: false },
    });

    if (!entity) {
      throw new NotFoundException(SOCIETY_LEVEL.ERRORS.NOT_FOUND);
    }

    // Save old data
    const oldData = { ...entity };

    entity.isDeleted = true;
    entity.isActive = false;
    entity.updatedBy = deletedBy;

    await this.sqlRepo.save(entity);

    // =========================
    // AUDIT (Non-blocking)
    // =========================
    try {
      await this.masterAuditLogService.auditLog({
        tableName: 'society_level_master',
        recordId: societyLevelId,
        action: 'DELETE',

        oldData,
        newData: null,

        changedBy: req?.user?.userId || null,
        ipAddress: req?.ip || null,
        platform: req?.headers['user-agent'] || null,
      });
    } catch (auditErr) {
      this.logger.warn('Audit log failed (SOCIETY LEVEL DELETE)', auditErr);
    }

    return {
      societyLevelId,
      message: SOCIETY_LEVEL.SUCCESS.DELETED,
    };
  } catch (error) {
    this.logger.error({
      error: error.message,
      stack: error.stack,
      societyLevelId,
    });

    throw new InternalServerErrorException(
      SOCIETY_LEVEL.ERRORS.DELETE_FAILED,
    );
  }
}

}