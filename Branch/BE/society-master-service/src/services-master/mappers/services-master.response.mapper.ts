export function servicesMasterResponseMapper(entity: any) {
    return {
        serviceId: entity.service_id,
        serviceCode: entity.service_code,
        serviceName: entity.service_name,
        description: entity.description,
        serviceType: entity.service_type,
        isMandatory: entity.is_mandatory,
        iconUrl: entity.icon_url,
        metadata: entity.metadata,
        displayOrder: entity.display_order,
        isActive: entity.is_active,
        isDeleted: entity.is_deleted,
        createdBy: entity.created_by,
        createdAt: entity.created_at,
        updatedBy: entity.updated_by,
        updatedAt: entity.updated_at,
    };
};
