DROP TABLE IF EXISTS identity.role_menu_permission_audit_log;

CREATE TABLE identity.role_menu_permission_audit_log
(
    audit_id    UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    permission_id UUID NOT NULL,

    action_type VARCHAR(20) NOT NULL
      CHECK (action_type IN ('CREATE', 'UPDATE', 'DELETE')),

    old_data    JSONB,
    new_data    JSONB,

    changed_by  UUID,

    changed_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    ip_address  INET,
    platform    TEXT
);
