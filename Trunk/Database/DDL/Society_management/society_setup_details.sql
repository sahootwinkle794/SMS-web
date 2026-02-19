

-- =====================================================
-- Create Society Table
-- =====================================================
CREATE TABLE IF NOT EXISTS society_management.society_setup_details
(
    -- Primary Key
    society_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    -- Basic Information
    society_name VARCHAR(150) NOT NULL,
    society_code VARCHAR(50) NOT NULL UNIQUE,
    registration_number VARCHAR(100) NOT NULL UNIQUE,

    society_type VARCHAR(50) NOT NULL,
	society_level_id UUID NULL,
    society_level_code VARCHAR(20) NULL,

    establishment_year INTEGER,

    -- Infrastructure JSONB Column
    -- Will contain:
    -- number_of_blocks
    -- parking_slots
    -- blocks array with block_name, buildings, floors, flats
    infrastructure_details JSONB NOT NULL DEFAULT '{}'::jsonb,

    -- Address
    address_line1 TEXT NOT NULL,
    area_locality VARCHAR(150) NOT NULL,
    city VARCHAR(100) NOT NULL,
    district VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    pincode VARCHAR(10) NOT NULL,

    -- Admin Info
    admin_name VARCHAR(150) NULL,
    admin_mobile VARCHAR(15) NULL,
    admin_email VARCHAR(150) NULL,

    package_id UUID NOT NULL,

    -- Integer Status
    -- 1 = ACTIVE
    -- 2 = INACTIVE
    -- 3 = SUSPENDED
    -- 4 = UNDER_MAINTENANCE
    status SMALLINT NOT NULL DEFAULT 1
        CHECK (status IN (1, 2, 3, 4)),

    onboarding_date TIMESTAMPTZ DEFAULT now(),

    created_by UUID NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_by UUID,
    updated_at TIMESTAMPTZ,

    is_deleted BOOLEAN NOT NULL DEFAULT false
);

-- ===============================
-- Indexes (Recommended)
-- ===============================

CREATE INDEX IF NOT EXISTS idx_society_status_details
ON society_management.society_setup_details (status)
WHERE is_deleted = false;

CREATE INDEX IF NOT EXISTS idx_society_city_details
ON society_management.society_setup_details (city);



