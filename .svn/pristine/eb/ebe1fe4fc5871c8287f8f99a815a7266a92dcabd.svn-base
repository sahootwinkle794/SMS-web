export function amenityTierCategoryAllResponseMapper(entities: any[]) {
    if (!entities || !entities.length) return [];

    return entities.map((item: any) => ({
        id: item.id,
        tierCode: item.tier_code,
        tierName: item.tier_name || null,
        categoryCode: item.category_code,
        categoryName: item.category_name || null,
        displayOrder: item.display_order,
        status: item.status,
        createdBy: item.created_by,
        createdAt: item.created_at,
        updatedBy: item.updated_by,
        updatedAt: item.updated_at,
    }));
}
