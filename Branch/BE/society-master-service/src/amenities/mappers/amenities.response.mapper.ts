// mappers/amenity.mapper.ts

import { AmenityEntity } from "../entities/amenities.entity";


export const amenityResponseMapper = (data: AmenityEntity) => ({
  amenityId: data.amenityId,
  amenityCode: data.amenityCode,
  amenityName: data.amenityName,
  description: data.description,
  iconUrl: data.iconUrl,
  isChargeable: data.isChargeable,
  displayOrder: data.displayOrder,
  metadata: data.metadata,
  isActive: data.isActive,
  createdBy: data.createdBy,
  createdAt: data.createdAt,
  updatedBy: data.updatedBy,
  updatedAt: data.updatedAt,
});
