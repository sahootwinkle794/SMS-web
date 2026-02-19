CREATE TABLE society_master.services_master (
    service_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    service_code VARCHAR(50) NOT NULL,
    service_name VARCHAR(150) NOT NULL,
    description TEXT,

    service_type VARCHAR(30), -- INTERNAL / EXTERNAL / VENDOR
    is_mandatory BOOLEAN NOT NULL DEFAULT FALSE,

    icon_url TEXT,
    metadata JSONB,

    display_order INTEGER DEFAULT 0,

    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    is_deleted BOOLEAN NOT NULL DEFAULT FALSE,

    created_by UUID,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_by UUID,
    updated_at TIMESTAMPTZ
);

CREATE UNIQUE INDEX uq_service_code_active
ON society_master.services_master (service_code)
WHERE is_deleted = FALSE;

CREATE INDEX idx_services_active
ON society_master.services_master (is_active)
WHERE is_deleted = FALSE;
