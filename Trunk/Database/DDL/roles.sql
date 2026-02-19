-- Table: roles
DROP TABLE IF EXISTS identity.roles;

CREATE TABLE IF NOT EXISTS identity.roles (
    role_unq_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    role_code INT NOT NULL UNIQUE,
    role_name VARCHAR(255) NOT NULL UNIQUE,
    status SMALLINT NOT NULL DEFAULT 1, -- 0=Inactive,1=Active,2=Deleted
    created_by VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_by VARCHAR(100),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Optional: Index on role_name for search
CREATE INDEX idx_roles_role_name ON identity.roles(role_name);
