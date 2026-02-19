CREATE TABLE society_master.facilities_master (
    facility_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    facility_code VARCHAR(50) NOT NULL,
    facility_name VARCHAR(150) NOT NULL,
    description TEXT,

    maintenance_required BOOLEAN NOT NULL DEFAULT TRUE,
    icon_url TEXT,

    display_order INTEGER DEFAULT 0,
    metadata JSONB,

    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    is_deleted BOOLEAN NOT NULL DEFAULT FALSE,

    created_by UUID,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_by UUID,
    updated_at TIMESTAMPTZ
);

CREATE UNIQUE INDEX uq_facility_code_active
ON society_master.facilities_master (facility_code)
WHERE is_deleted = FALSE;

CREATE INDEX idx_facilities_active
ON society_master.facilities_master (is_active)
WHERE is_deleted = FALSE;
