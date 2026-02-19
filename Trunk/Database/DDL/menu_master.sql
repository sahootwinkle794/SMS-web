-- Table: menu_master
-- DROP TABLE IF EXISTS identity.menu_master;

CREATE TABLE IF NOT EXISTS identity.menu_master (
    menu_unq_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    menu_code BIGINT NOT NULL UNIQUE,
    menu_name VARCHAR(200) NOT NULL,
    menu_desc VARCHAR(300),
    parent_menu BIGINT NOT NULL,
    menu_level INT DEFAULT 1,
    menu_seq INT DEFAULT 1,
    menu_url VARCHAR(300),
    menu_icon TEXT, -- Store Base64 data here
    created_by VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_by VARCHAR(100),
    updated_at TIMESTAMP DEFAULT NOW(),
    status SMALLINT DEFAULT 1, -- 0=Inactive,1=Active,2=Deleted

    CONSTRAINT fk_parent_menu FOREIGN KEY (parent_menu)
        REFERENCES identity.menu_master(menu_code)
        ON DELETE SET NULL
);

CREATE INDEX idx_menu_name ON identity.menu_master(menu_name);
CREATE INDEX idx_status ON identity.menu_master(status);
CREATE INDEX idx_parent_menu ON identity.menu_master(parent_menu);
