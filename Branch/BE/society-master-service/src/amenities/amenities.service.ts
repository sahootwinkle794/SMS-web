import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
  Optional,
} from '@nestjs/common';
import { amenityResponseMapper } from './mappers/amenities.response.mapper';
import { UpdateAmenityDto } from './dto/update-amenities.dto';
import { CreateAmenityDto } from './dto/create-amenities.dto';
import { AmenityEntity } from './entities/amenities.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { AMENITY } from 'src/common/messages/specific.msg';
import { QueryAmenityDto } from './dto/query-amenities.dto';
import { MasterAuditService } from 'src/audit/audit-master.service';
import { USER_UUID_ID } from 'src/common/constants/common.constant';

@Injectable()
export class AmenityService {
  private readonly logger = new Logger(AmenityService.name);

  constructor(
    private readonly masterAuditLogService : MasterAuditService,
    @Optional()
    @InjectRepository(AmenityEntity)
    private readonly sqlRepo: Repository<AmenityEntity>,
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
    if (!method) {
      this.logger.error(`Invalid function call: ${fn}`);
      throw new InternalServerErrorException('Invalid operation');
    }

    return method(...args);
  }

  /* ---------- GET BY ID ---------- */
  async _getByIdSql(amenityId: string) {
    try {
      const entity = await this.sqlRepo.findOne({
        where: { amenityId, isDeleted: false },
      });

      if (!entity) {
        throw new NotFoundException(AMENITY.ERRORS.AMENITY_NOT_FOUND);
      }

      return {
        message: AMENITY.SUCCESS.AMENITY_FETCHED,
        data: amenityResponseMapper(entity),
      };
    } catch (err) {
      this.logger.error(`Fetch amenity failed: ${amenityId}`, err.stack);

      if (err instanceof NotFoundException) throw err;

      throw new InternalServerErrorException(AMENITY.ERRORS.FETCH_ONE_FAILED);
    }
  }

  /* ---------- GET ALL ---------- */
  async _getAllSql(query: QueryAmenityDto) {
    try {
      const hasQuery =
        query.search ||
        query.page ||
        query.limit ||
        query.sortBy ||
        query.sortOrder;

      const qb = this.sqlRepo.createQueryBuilder('a');

      qb.where('a.isDeleted = false');

      // Search
      if (query.search) {
        qb.andWhere('a.amenityName ILIKE :search', {
          search: `%${query.search}%`,
        });
      }

      // Case 1: No pagination params → return ALL
      if (!hasQuery) {
        const data = await qb.orderBy('a.displayOrder', 'ASC').getMany();

        return {
          page: null,
          limit: null,
          total: data.length,
          totalPages: 1,
          message: AMENITY.SUCCESS.AMENITY_FETCHED,
          data: data.map(amenityResponseMapper),
        };
      }

      // Case 2: Pagination
      const page = Number(query.page) || 1;
      const limit = Number(query.limit) || 10;
      const skip = (page - 1) * limit;

      // Allow only safe columns for sorting
      const allowedSortFields = ['createdAt', 'displayOrder', 'amenityName'];

      const sortBy =
        query.sortBy && allowedSortFields.includes(query.sortBy)
          ? query.sortBy
          : 'createdAt';

      const sortOrder = query.sortOrder || 'DESC';

      qb.orderBy(`a.${sortBy}`, sortOrder).skip(skip).take(limit);

      const [data, total] = await qb.getManyAndCount();

      return {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        message: AMENITY.SUCCESS.AMENITY_FETCHED,
        data: data.map(amenityResponseMapper),
      };
    } catch (error) {
      this.logger.error({
        message: 'Fetch amenities failed',
        error: error.message,
        stack: error.stack,
        payload: query,
      });

      throw new InternalServerErrorException(AMENITY.ERRORS.FETCH_FAILED);
    }
  }

  /* ---------- CREATE ---------- */
  
  async _createSql(dto: CreateAmenityDto, req: any) {
  try {
    const entity = this.sqlRepo.create({
      amenityCode: dto.amenityCode,
      amenityName: dto.amenityName,
      description: dto.description,
      iconUrl: dto.iconUrl,
      isChargeable: dto.isChargeable ?? false,
      displayOrder: dto.displayOrder ?? 0,
      metadata: dto.metadata,
      createdBy: dto.createdBy,
    });

    const saved = await this.sqlRepo.save(entity);

    // =========================
    // AUDIT (Non-blocking)
    // =========================
    try {
      await this.masterAuditLogService.auditLog({
        tableName: 'amenities_master',
        recordId: saved.amenityId,
        action: 'CREATE',

        newData: saved,

        changedBy: req.user?.userId,
        ipAddress: req.ip ?? null,
        platform: req.headers['user-agent'] ?? null,
      });
    } catch (auditErr) {
      this.logger.warn('Audit log failed (AMENITY CREATE)', auditErr);
    }

    return {
      message: AMENITY.SUCCESS.AMENITY_CREATED,
      data: amenityResponseMapper(saved),
    };
  } catch (err) {
    this.logger.error('Amenity creation failed', err.stack);

    if (err?.code === '23505') {
      throw new BadRequestException(AMENITY.ERRORS.CREATE_FAILED);
    }

    throw new InternalServerErrorException(AMENITY.ERRORS.CREATE_FAILED);
  }
}


  /* ---------- UPDATE ---------- */
  async _updateSql(amenityId: string, dto: UpdateAmenityDto, req: any) {
  try {
    const entity = await this.sqlRepo.findOne({
      where: { amenityId, isDeleted: false },
    });

    if (!entity) {
      throw new NotFoundException(AMENITY.ERRORS.AMENITY_NOT_FOUND);
    }

    // Save old data
    const oldData = { ...entity };

    if (dto.amenityCode !== undefined) entity.amenityCode = dto.amenityCode;
    if (dto.amenityName !== undefined) entity.amenityName = dto.amenityName;
    if (dto.description !== undefined) entity.description = dto.description;
    if (dto.iconUrl !== undefined) entity.iconUrl = dto.iconUrl;
    if (dto.isChargeable !== undefined)
      entity.isChargeable = dto.isChargeable;
    if (dto.displayOrder !== undefined)
      entity.displayOrder = dto.displayOrder;
    if (dto.metadata !== undefined) entity.metadata = dto.metadata;

    entity.updatedBy = '550e8400-e29b-41d4-a716-446655440000';

    const saved = await this.sqlRepo.save(entity);

    // =========================
    // AUDIT (Non-blocking)
    // =========================
    try {
      await this.masterAuditLogService.auditLog({
        tableName: 'amenities_master',
        recordId: amenityId,
        action: 'UPDATE',

        oldData,
        newData: saved,

        changedBy: req.user?.userId,
        ipAddress: req.ip ?? null,
        platform: req.headers['user-agent'] ?? null,
      });
    } catch (auditErr) {
      this.logger.warn('Audit log failed (AMENITY UPDATE)', auditErr);
    }

    return {
      message: AMENITY.SUCCESS.AMENITY_UPDATED,
      data: amenityResponseMapper(saved),
    };
  } catch (err) {
    this.logger.error(`Amenity update failed: ${amenityId}`, err.stack);

    if (err instanceof NotFoundException) throw err;

    if (err?.code === '23505') {
      throw new BadRequestException(AMENITY.ERRORS.UPDATE_FAILED);
    }

    throw new InternalServerErrorException(AMENITY.ERRORS.UPDATE_FAILED);
  }
}


  /* ---------- DELETE ---------- */
  async _deleteSql(amenityId: string, req: any) {
    try {
      const deletedBy =req?.user?.userId || USER_UUID_ID;
    const entity = await this.sqlRepo.findOne({
      where: { amenityId, isDeleted: false },
    });

    if (!entity) {
      throw new NotFoundException(AMENITY.ERRORS.AMENITY_NOT_FOUND);
    }

    // Save old data
    const oldData = { ...entity };

    entity.isDeleted = true;
    entity.isActive = false;
    entity.updatedBy = deletedBy;

    const saved = await this.sqlRepo.save(entity);

    // =========================
    // AUDIT (Non-blocking)
    // =========================
    try {
      await this.masterAuditLogService.auditLog({
        tableName: 'amenities_master',
        recordId: amenityId,
        action: 'DELETE',

        oldData,
        newData: null,

        changedBy: req.user?.userId,
        ipAddress: req.ip ?? null,
        platform: req.headers['user-agent'] ?? null,
      });
    } catch (auditErr) {
      this.logger.warn('Audit log failed (AMENITY DELETE)', auditErr);
    }

    return {
      message: AMENITY.SUCCESS.AMENITY_DELETED,
      amenityId,
    };
  } catch (err) {
    this.logger.error(`Amenity delete failed: ${amenityId}`, err.stack);

    if (err instanceof NotFoundException) throw err;

    throw new InternalServerErrorException(AMENITY.ERRORS.DELETE_FAILED);
  }
}

}
