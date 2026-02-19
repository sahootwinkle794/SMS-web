import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
  Optional,
} from '@nestjs/common';

import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { SOCIETY } from 'src/common/messages/specific.msg';
import { SocietySetupDetailsEntity } from './entities/society-details.entity';
import { societyDetailsResponseMapper } from './mappers/society-details.response.mapper';
import { CreateSocietySetupDetailsDto } from './dto/create-society-details.dto';
import { UpdateSocietyDetailsDto } from './dto/update-society-details.dto';
import { QuerySocietyDto } from './dto/query-society-details.dto';

@Injectable()
export class SocietyDetailsService {
  private readonly logger = new Logger(SocietyDetailsService.name);

  constructor(
    @Optional()
    @InjectRepository(SocietySetupDetailsEntity)
    private readonly sqlRepo: Repository<SocietySetupDetailsEntity>,
  ) { }

  async executeByDBType(fn: string, ...args: any[]) {
    const methodMap: Record<string, Function> = {
      create: this._createSql.bind(this),
      update: this._updateSql.bind(this),
      getAll: this._getAllSql.bind(this),
      getById: this._getByIdSql.bind(this),
    };

    const method = methodMap[fn];
    if (!method) {
      this.logger.error(`Invalid function call: ${fn}`);
      throw new InternalServerErrorException('Invalid operation');
    }

    return method(...args);
  }

  /* ---------- GET BY ID ---------- */
  async _getByIdSql(societyId: string) {
    try {
      const entity = await this.sqlRepo.findOne({
        where: {
          societyId,
          isDeleted: false,
        },
      });

      if (!entity) {
        throw new NotFoundException(SOCIETY.ERRORS.SOCIETY_NOT_FOUND);
      }
      let data = societyDetailsResponseMapper(entity)
      return {
        ...data,
        message: SOCIETY.SUCCESS.SOCIETY_FETCHED,
      };
    } catch (err) {
      this.logger.error(
        `Fetch society failed | societyId=${societyId}`,
        err.stack,
      );

      if (err instanceof NotFoundException) throw err;

      throw new InternalServerErrorException(
        SOCIETY.ERRORS.FETCH_ONE_FAILED,
      );
    }
  }


  /* ---------- GET ALL ---------- */
  async _getAllSql(query: QuerySocietyDto) {
    try {
      const hasQuery =
        query.search ||
        query.page ||
        query.limit ||
        query.sortBy ||
        query.sortOrder;

      const qb = this.sqlRepo.createQueryBuilder('s');

      qb.where('s.isDeleted = false');

      /* ---------- SEARCH ---------- */
      if (query.search) {
        qb.andWhere(
          `(s.societyName ILIKE :search
          OR s.societyCode ILIKE :search
          OR s.city ILIKE :search)`,
          { search: `%${query.search}%` },
        );
      }

      /* ---------- NO PAGINATION ---------- */
      if (!hasQuery) {
        const data = await qb
          .orderBy('s.createdAt', 'DESC')
          .getMany();

        return {
          page: null,
          limit: null,
          total: data.length,
          totalPages: 1,
          message: SOCIETY.SUCCESS.SOCIETY_FETCHED,
          data: data.map(societyDetailsResponseMapper),
        };
      }

      /* ---------- PAGINATION ---------- */
      const page = Number(query.page) || 1;
      const limit = Number(query.limit) || 10;
      const skip = (page - 1) * limit;

      const allowedSortFields = [
        'createdAt',
        'societyName',
        'societyCode',
        'city',
        'status',
      ];

      const sortBy =
        query.sortBy && allowedSortFields.includes(query.sortBy)
          ? query.sortBy
          : 'createdAt';

      const sortOrder = query.sortOrder || 'DESC';

      qb.orderBy(`s.${sortBy}`, sortOrder)
        .skip(skip)
        .take(limit);

      const [data, total] = await qb.getManyAndCount();
      return {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        message: SOCIETY.SUCCESS.SOCIETY_FETCHED,
        data: data.map(societyDetailsResponseMapper)
      };
    } catch (error) {
      this.logger.error({
        message: 'Fetch societies failed',
        error: error.message,
        stack: error.stack,
        payload: query,
      });

      throw new InternalServerErrorException(
        SOCIETY.ERRORS.FETCH_FAILED,
      );
    }
  }


  /* ---------- CREATE ---------- */
  async _createSql(dto: CreateSocietySetupDetailsDto, req: any) {
    try {

      // const entity = this.sqlRepo.create({
      //   /* -------- BASIC DETAILS -------- */
      //   societyName: dto.societyName,
      //   societyCode: dto.societyCode,
      //   registrationNumber: dto.registrationNumber,
      //   societyType: dto.societyType,
      //   societyLevelId: dto.societyLevelId,
      //   societyLevelCode: dto.societyLevelCode,
      //   establishmentYear: dto.establishmentYear,
      //   totalArea: dto.totalArea,

      //   /* -------- INFRASTRUCTURE -------- */
      //   numberOfBlocks: dto.numberOfBlocks,
      //   blocks: dto.blocks,
      //   // numberOfBuildings: dto.numberOfBuildings,
      //   // numberOfFloors: dto.numberOfFloors,
      //   // totalFlats: dto.totalFlats,
      //   // flatSizeRange: dto.flatSizeRange,
      //   // parkingSlots: dto.parkingSlots,
      //   // commercialUnits: dto.commercialUnits,

      //   /* -------- ADDRESS -------- */
      //   addressLine1: dto.addressLine1,
      //   areaLocality: dto.areaLocality,
      //   city: dto.city,
      //   districtCode: dto.districtCode,
      //   stateCode: dto.stateCode,
      //   pincode: dto.pincode,
      //   landmark: dto.landmark,

      //   /* -------- ADMIN DETAILS -------- */
      //   adminName: dto.adminName,
      //   adminMobile: dto.adminMobile,
      //   adminEmail: dto.adminEmail,

      //   /* -------- PACKAGE -------- */
      //   packageId: dto.packageId,

      //   /* -------- SYSTEM -------- */
      //   createdBy: dto.createdBy,
      // });

      const entity = this.sqlRepo.create({
        ...dto,
        createdBy: req.user.userId
      });

      const saved = await this.sqlRepo.save(entity);
      let data = societyDetailsResponseMapper(saved)
      return {
        ...data,
        message: SOCIETY.SUCCESS.SOCIETY_CREATED,
      };
    } catch (err) {
      this.logger.error('Society creation failed', err.stack);

      // duplicate societyCode / registrationNumber
      if (err?.code === '23505') {
        throw new BadRequestException(
          SOCIETY.ERRORS.CREATE_FAILED,
        );
      }

      throw new InternalServerErrorException(
        SOCIETY.ERRORS.CREATE_FAILED,
      );
    }
  }



  /* ---------- UPDATE ---------- */
  async _updateSql(
    societyId: string,
    dto: UpdateSocietyDetailsDto,
    req: any
  ) {
    try {
      const entity = await this.sqlRepo.findOne({
        where: {
          societyId,
          isDeleted: false,
        },
      });

      if (!entity) {
        throw new NotFoundException(
          SOCIETY.ERRORS.SOCIETY_NOT_FOUND,
        );
      }

      /* -------- BASIC DETAILS -------- */
      if (dto.societyName !== undefined)
        entity.societyName = dto.societyName;

      if (dto.societyCode !== undefined)
        entity.societyCode = dto.societyCode;

      if (dto.registrationNumber !== undefined)
        entity.registrationNumber = dto.registrationNumber;

      if (dto.societyType !== undefined)
        entity.societyType = dto.societyType;

      if (dto.societyLevelId !== undefined)
        entity.societyLevelId = dto.societyLevelId;

      if (dto.societyLevelCode !== undefined)
        entity.societyLevelCode = dto.societyLevelCode;

      if (dto.establishmentYear !== undefined)
        entity.establishmentYear = dto.establishmentYear;

      if (dto.totalArea !== undefined)
        entity.totalArea = dto.totalArea;

      /* -------- INFRASTRUCTURE -------- */
      if (dto.numberOfBlocks !== undefined)
        entity.infrastructureDetails.numberOfBlocks = dto.numberOfBlocks;

      // if (dto.numberOfBuildings !== undefined)
      //   entity.numberOfBuildings = dto.numberOfBuildings;

      // if (dto.numberOfFloors !== undefined)
      //   entity.numberOfFloors = dto.numberOfFloors;

      // if (dto.totalFlats !== undefined)
      //   entity.totalFlats = dto.totalFlats;

      // if (dto.flatSizeRange !== undefined)
      //   entity.flatSizeRange = dto.flatSizeRange;

      // if (dto.parkingSlots !== undefined)
      //   entity.parkingSlots = dto.parkingSlots;

      // if (dto.commercialUnits !== undefined)
      //   entity.commercialUnits = dto.commercialUnits;

      /* -------- ADDRESS -------- */
      if (dto.addressLine1 !== undefined)
        entity.addressLine1 = dto.addressLine1;

      if (dto.areaLocality !== undefined)
        entity.areaLocality = dto.areaLocality;

      if (dto.city !== undefined)
        entity.city = dto.city;

      if (dto.districtCode !== undefined)
        entity.districtCode = dto.districtCode;

      if (dto.stateCode !== undefined)
        entity.stateCode = dto.stateCode;

      if (dto.pincode !== undefined)
        entity.pincode = dto.pincode;

      if (dto.landmark !== undefined)
        entity.landmark = dto.landmark;

      /* -------- ADMIN DETAILS -------- */
      if (dto.adminName !== undefined)
        entity.adminName = dto.adminName;

      if (dto.adminMobile !== undefined)
        entity.adminMobile = dto.adminMobile;

      if (dto.adminEmail !== undefined)
        entity.adminEmail = dto.adminEmail;

      /* -------- PACKAGE -------- */
      if (dto.packageId !== undefined)
        entity.packageId = dto.packageId;

      /* -------- SYSTEM -------- */
      entity.updatedBy = req.user.userId
      // dto.updatedBy ??

      const saved = await this.sqlRepo.save(entity);
      let data = societyDetailsResponseMapper(saved)
      return {
        ...data,
        message: SOCIETY.SUCCESS.SOCIETY_UPDATED
      };
    } catch (err) {
      this.logger.error(
        `Society update failed: ${societyId}`,
        err.stack,
      );

      if (err instanceof NotFoundException) throw err;

      // duplicate societyCode / registrationNumber
      if (err?.code === '23505') {
        throw new BadRequestException(
          SOCIETY.ERRORS.UPDATE_FAILED,
        );
      }

      throw new InternalServerErrorException(
        SOCIETY.ERRORS.UPDATE_FAILED,
      );
    }
  }




  /* ---------- DELETE ---------- */
  // async _deleteSql(amenityId: string, deletedBy: string) {
  //   try {
  //     const entity = await this.sqlRepo.findOne({
  //       where: { amenityId, isDeleted: false },
  //     });

  //     if (!entity) {
  //       throw new NotFoundException(AMENITY.ERRORS.AMENITY_NOT_FOUND);
  //     }

  //     entity.isDeleted = true;
  //     entity.isActive = false;
  //     entity.updatedBy = deletedBy;

  //     await this.sqlRepo.save(entity);

  //     return {
  //       message: AMENITY.SUCCESS.AMENITY_DELETED,
  //       amenityId,
  //     };
  //   } catch (err) {
  //     this.logger.error(`Amenity delete failed: ${amenityId}`, err.stack);

  //     if (err instanceof NotFoundException) throw err;

  //     throw new InternalServerErrorException(AMENITY.ERRORS.DELETE_FAILED);
  //   }
  // }
}
