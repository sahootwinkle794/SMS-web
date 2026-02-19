import { CategoryAmenityMapEntity } from "../entities/category-amenity-map.entities";

export function categoryAmenityRequestMapper(data: any): Partial<CategoryAmenityMapEntity> {
    return {
        category_code: data.categoryCode,
        amenity_id: data.amenityId,
        display_order: data.displayOrder,
        status: data.status,
        metadata: data.metadata
    };
}
