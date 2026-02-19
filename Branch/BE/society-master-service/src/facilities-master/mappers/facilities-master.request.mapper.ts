
export const facilitiesReqMapperSql = (dto: any) => {
    return {
    facility_code: dto.facilityCode,
    facility_name: dto.facilityName,
    description: dto.description ?? null,
    maintenance_required: dto.maintenanceRequired ?? true,
    icon_url: dto.iconUrl ?? null,
    display_order: dto.displayOrder ?? 0,
    metadata: dto.metadata ?? null,
    is_active: dto.isActive ?? true,
    created_by: dto.createdBy ?? null
}
};