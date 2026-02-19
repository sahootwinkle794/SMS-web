CREATE TABLE society_master.amenities_master (
    amenity_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    amenity_code VARCHAR(50) NOT NULL,
    amenity_name VARCHAR(150) NOT NULL,
    description TEXT,

    icon_url TEXT,
    is_chargeable BOOLEAN NOT NULL DEFAULT FALSE,

    display_order INTEGER DEFAULT 0,
    metadata JSONB,

    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    is_deleted BOOLEAN NOT NULL DEFAULT FALSE,

    created_by UUID,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_by UUID,
    updated_at TIMESTAMPTZ
);

CREATE UNIQUE INDEX uq_amenity_code_active
ON society_master.amenities_master (amenity_code)
WHERE is_deleted = FALSE;

CREATE INDEX idx_amenities_active
ON society_master.amenities_master (is_active)
WHERE is_deleted = FALSE;
