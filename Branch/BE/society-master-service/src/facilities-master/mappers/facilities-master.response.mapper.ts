export const facilitiesResMapperSql = (dto: any) => {
    return {
        id: dto.facility_id,
        facilityCode: dto.facility_code,
        facilityName: dto.facility_name,
        description: dto.description ?? null,
        maintenanceRequired: dto.maintenance_required ?? true,
        iconUrl: dto.icon_url ?? null,
        displayOrder: dto.display_order ?? 0,
        metadata: dto.metadata ?? null,
        isActive: dto.is_active ?? true,
        createdBy: dto.created_by ?? null,
        createdAt: dto.created_at ?? null,
        updatedBy: dto.updated_by ?? null,
        updatedAt: dto.updated_at ?? null,
    }
};