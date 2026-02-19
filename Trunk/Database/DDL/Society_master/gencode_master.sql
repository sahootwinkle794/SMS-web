

-- Create gencode_master table
CREATE TABLE IF NOT EXISTS society_master.gencode_master (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    group_code VARCHAR(50) NOT NULL,
    gen_code   VARCHAR(50) NOT NULL,
    name       VARCHAR(150) NOT NULL,

    status SMALLINT NOT NULL DEFAULT 1,
    -- 0 = Inactive, 1 = Active, 2 = Deleted

    created_by UUID,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,

    updated_by UUID,
    updated_at TIMESTAMP WITH TIME ZONE
);

-- Indexes (WITH schema)
CREATE INDEX IF NOT EXISTS idx_gencode_master_group_code
    ON society_master.gencode_master (group_code);

CREATE INDEX IF NOT EXISTS idx_gencode_master_gen_code
    ON society_master.gencode_master (gen_code);

-- Unique index for group_code + gen_code
CREATE UNIQUE INDEX IF NOT EXISTS uq_gencode_master_group_gen
    ON society_master.gencode_master (group_code, gen_code);
