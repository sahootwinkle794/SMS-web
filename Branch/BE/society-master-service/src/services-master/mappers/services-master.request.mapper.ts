export function servicesReqMapper(service: any) {
    return {
        service_code: service.serviceCode,
        service_name: service.serviceName,
        description: service.description,
        service_type: service.serviceType,
        is_mandatory: service.isMandatory,
        icon_url: service.iconUrl,
        metadata: service.metadata,
        display_order: service.displayOrder,
        is_active: service.isActive,
        is_deleted: service.isDeleted,
        created_by: service.createdBy
    }
}