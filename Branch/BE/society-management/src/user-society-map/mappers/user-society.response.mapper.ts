export function userSocietyResponseMapper(entity: any) {
    return {
        id: entity.id,
        userId: entity.user_id,
        societyId: entity.society_id,
        userRole: entity.user_role,
        isActive: entity.is_active,
        createdBy: entity.created_by,
        createdAt: entity.created_at,
        updatedBy: entity.updated_by,
        updatedAt: entity.updated_at,
    };
};
