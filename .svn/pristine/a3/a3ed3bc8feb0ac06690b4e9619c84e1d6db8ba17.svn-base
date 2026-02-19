CREATE TABLE society_management.category_amenity_map (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    category_code VARCHAR(50) NOT NULL,
    amenity_id UUID NOT NULL,

    display_order INT DEFAULT 0,
    status SMALLINT NOT NULL DEFAULT 1,
    metadata JSONB DEFAULT '{}'::jsonb,

    created_by UUID NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_by UUID,
    updated_at TIMESTAMPTZ,

    CONSTRAINT uq_category_amenity UNIQUE (category_code, amenity_id)
);
