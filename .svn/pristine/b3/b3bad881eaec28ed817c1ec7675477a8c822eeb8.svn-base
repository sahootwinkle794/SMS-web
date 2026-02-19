export function categoryAmenityMapAllResponseMapper(rows: any[]) {
    if (!rows?.length) return [];

    return rows.map((item: any) => ({
        id: item.id,

        // Category (from gencode_master)
        categoryCode: item.category_code,
        categoryName: item.gencode_name,
        displayOrder: item.display_order,

        // Amenity (from amenities_master)
        amenityCode: item.amenity_code,
        amenityName: item.amenity_name,
        amenityDescription: item.description ?? null,
        amenityIconUrl: item.icon_url ?? null,
        isAmenityChargeable: item.is_chargeable,
        isAmenityActive: item.is_active ?? false,
        amenityMetadata: item.amenity_metadata ?? {},

        // Mapping info
        status: item.mapping_status,
        createdBy: item.created_by,
        createdAt: item.created_at,
        updatedBy: item.updated_by,
        updatedAt: item.updated_at,
    }));
}
