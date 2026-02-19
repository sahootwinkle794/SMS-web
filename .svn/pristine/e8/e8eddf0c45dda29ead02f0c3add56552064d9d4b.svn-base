CREATE TABLE society_management.package_tier_map (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    package_id UUID NOT NULL,
    tier_code VARCHAR(50) NOT NULL,

    tier_price NUMERIC(12,2),
    is_included BOOLEAN DEFAULT TRUE,
    status SMALLINT DEFAULT 1,

    created_by UUID NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_by UUID,
    updated_at TIMESTAMPTZ,

    CONSTRAINT uq_package_tier UNIQUE (package_id, tier_code)
);
