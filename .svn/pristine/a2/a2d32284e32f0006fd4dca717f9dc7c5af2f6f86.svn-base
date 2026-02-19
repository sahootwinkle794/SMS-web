

export function packageTierAllResponseMapper(entities: any[]) {
    if (!entities || !entities.length) return [];

    return entities.map((item: any) => ({
        id: item.id,
        packageCode: item.package_code,
        packageName: item.package_name,
        billingCycle: item.billing_cycle || null,
        price: item.price,
        allowsTrial: item.allows_trial,
        trialDays: item.trial_days || null,
        tierCode: item.tier_code,
        tierName: item.tier_name,
        tierPrice: item.tier_price,
        isIncluded: item.is_included,
        status: item.status,
        createdBy: item.created_by,
        createdAt: item.created_at,
        updatedBy: item.updated_by,
        updatedAt: item.updated_at,
    }));


}
