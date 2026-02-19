export function amenityTierCategoryMapReqMapper(mapped: any) {
    // return {
    //     tier_code: mapped.tierCode,
    //     category_code: mapped.categoryCode,
    //     display_order: mapped.displayOrder,
    //     status: mapped.status,
    //     created_by: mapped.createdBy
    // };

    const data: any = {};

    if (mapped.tierCode !== undefined) {
        data.tier_code = mapped.tierCode;
    }

    if (mapped.categoryCode !== undefined) {
        data.category_code = mapped.categoryCode;
    }

    if (mapped.displayOrder !== undefined) {
        data.display_order = mapped.displayOrder;
    }

    if (mapped.status !== undefined) {
        data.status = mapped.status;
    }
    data.created_by = mapped.createdBy

    return data;
}
