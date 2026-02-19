CREATE TABLE identity.user_audit_log
(
    audit_id UUID NOT NULL DEFAULT gen_random_uuid(),

    user_id VARCHAR(50) NOT NULL,

    action_type VARCHAR(20) NOT NULL
        CHECK (action_type IN ('CREATE', 'UPDATE', 'DELETE')),

    old_data JSONB,
    new_data JSONB,

    changed_by UUID,

    changed_at TIMESTAMPTZ NOT NULL DEFAULT now(),

    ip_address INET,

    platform TEXT,

    CONSTRAINT user_audit_log_pkey PRIMARY KEY (audit_id)
);