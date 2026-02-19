CREATE TABLE society_management.society_domain_mapping (
    domain_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    society_id UUID NOT NULL,

    domain_name VARCHAR(150) NOT NULL,

    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE', -- ACTIVE / INACTIVE

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ,
    is_deleted BOOLEAN NOT NULL DEFAULT FALSE
);
