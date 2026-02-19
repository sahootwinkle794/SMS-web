CREATE TABLE society_management.user_society_map (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    user_id UUID NOT NULL,          -- from identity service
    society_id UUID NOT NULL,       -- from society_management.societies

    user_role VARCHAR(50) NOT NULL, -- ADMIN / MEMBER / SECRETARY etc.

    is_active BOOLEAN NOT NULL DEFAULT TRUE,

    created_by UUID NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_by UUID,
    updated_at TIMESTAMPTZ,

    CONSTRAINT uq_user_society UNIQUE (user_id, society_id)
);
