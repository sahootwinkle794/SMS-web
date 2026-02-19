import { SocietySetupDetailsEntity } from "../entities/society-details.entity";

export const societyDetailsResponseMapper = (
  data: SocietySetupDetailsEntity,
) => {
  if (!data) return null;

  return {
    societyId: data.societyId,

    /* -------- BASIC DETAILS -------- */
    societyName: data.societyName,
    societyCode: data.societyCode,
    registrationNumber: data.registrationNumber,
    societyType: data.societyType,
    societyLevel: data.societyLevelCode,
    establishmentYear: data.establishmentYear,
    totalArea: data.totalArea,

    /* -------- INFRASTRUCTURE -------- */
    // numberOfBlocks: data.numberOfBlocks,
    // numberOfBuildings: data.numberOfBuildings ?? null,
    blocks: data.infrastructureDetails.blocks?.map((block: any) => ({
      blockName: block.blockName,
      numberOfFloors: block.numberOfFloors,
      totalFlats: block.totalFlats,
      parkingSlots: block.parkingSlots ?? null,
    })) ?? [],

    /* -------- ADDRESS -------- */
    addressLine1: data.addressLine1,
    areaLocality: data.areaLocality,
    city: data.city,
    districtCode: data.districtCode,
    stateCode: data.stateCode,
    pincode: data.pincode,
    landmark: data.landmark,

    /* -------- ADMIN DETAILS -------- */
    adminName: data.adminName,
    adminMobile: data.adminMobile,
    adminEmail: data.adminEmail,

    /* -------- PACKAGE -------- */
    packageId: data.packageId,

    /* -------- STATUS & AUDIT -------- */
    status: data.status,
    onboardingDate: data.onboardingDate,
    isDeleted: data.isDeleted,

    createdBy: data.createdBy,
    createdAt: data.createdAt,
    updatedBy: data.updatedBy,
    updatedAt: data.updatedAt,
  };
};
