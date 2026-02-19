export function packageReqMapper(pckg: any) {
    return {
        package_code: pckg.packageCode,
        package_name: pckg.packageName,
        billing_cycle: pckg.billingCycle?.toUpperCase(),
        duration_days: pckg.durationDays ?? null,
        price: Number(pckg.price),
        allows_trial: !!pckg.allowsTrial,
        trial_days: pckg.allowsTrial ? pckg.trialDays ?? 0 : 0,
        created_by: pckg.createdBy,
    };
}
