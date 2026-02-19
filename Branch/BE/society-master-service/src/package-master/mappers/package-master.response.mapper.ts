export function packageResMapper(pkg: any) {
  return {
    id: pkg.package_id,
    packageCode: pkg.package_code,
    packageName: pkg.package_name,
    billingCycle: pkg.billing_cycle,
    durationDays: pkg.duration_days,
    price: Number(pkg.price),
    allowsTrial: pkg.allows_trial,
    trialDays: pkg.trial_days,
    status: pkg.status,
    createdBy: pkg.created_by,
    createdAt: pkg.created_at,
    updatedBy: pkg.updated_by,
    updatedAt: pkg.updated_at,
  };
}
