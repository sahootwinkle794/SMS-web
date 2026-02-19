import { PackageTierMapEntity } from "../entities/package-tier-map.entities";

export function packageTierMapRequestMapper(data: any): Partial<PackageTierMapEntity> {
    return {
        package_id: data.packageId,
        tier_code: data.tierCode,
        tier_price: data.tierPrice,
        is_included: data.isIncluded,
        status: data.status,
    };
}
