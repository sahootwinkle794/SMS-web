CREATE TABLE society_management.user_society_level_map (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    user_id UUID NOT NULL,
    society_level_id UUID NOT NULL,

    is_active BOOLEAN NOT NULL DEFAULT TRUE,

    created_by UUID,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_by UUID,
    updated_at TIMESTAMPTZ,

    CONSTRAINT fk_uslm_user
        FOREIGN KEY (user_id)
        REFERENCES identity.users(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_uslm_society_level
        FOREIGN KEY (society_level_id)
        REFERENCES society_master.society_level_master(society_level_id),

    CONSTRAINT uq_user_society_level
        UNIQUE (user_id, society_level_id)
);
