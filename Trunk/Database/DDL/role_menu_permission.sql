-- Table: identity.role_menu_permissions

DROP TABLE IF EXISTS identity.role_menu_permissions;
CREATE TABLE identity.role_menu_permissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role_unq_id UUID NOT NULL REFERENCES identity.roles(role_unq_id) ON DELETE CASCADE,
  menu_unq_id UUID NOT NULL REFERENCES identity.menu_master(menu_unq_id) ON DELETE CASCADE,
  can_read BOOLEAN DEFAULT FALSE,
  can_write BOOLEAN DEFAULT FALSE,
  can_delete BOOLEAN DEFAULT FALSE,
  can_approve BOOLEAN DEFAULT FALSE,
  UNIQUE(role_unq_id, menu_unq_id)
);