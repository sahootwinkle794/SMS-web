CREATE TABLE society_management.societies (

    society_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    society_name VARCHAR(150) NOT NULL,
    society_code VARCHAR(50) NOT NULL,
    registration_number VARCHAR(100) NOT NULL,

    society_type VARCHAR(50) NOT NULL,      -- Apartment / Villa / Mixed
    society_level VARCHAR(20) NOT NULL,     -- High / Medium / Low

    establishment_year INT,
    total_area NUMERIC(12, 2),               -- Sq.ft / Acres

    number_of_blocks INT NOT NULL,
    number_of_buildings INT NOT NULL,
    number_of_floors INT NOT NULL,
    total_flats INT NOT NULL,
    flat_size_range VARCHAR(100),
    parking_slots INT,
    commercial_units INT,

    address_line1 TEXT NOT NULL,
    area_locality VARCHAR(150) NOT NULL,
    city VARCHAR(100) NOT NULL,
    district VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    pincode VARCHAR(10) NOT NULL,
    landmark TEXT,

    admin_name VARCHAR(150) NOT NULL,
    admin_mobile VARCHAR(15) NOT NULL,
    admin_email VARCHAR(150) NOT NULL,
    admin_role VARCHAR(50) NOT NULL DEFAULT 'SOCIETY_ADMIN',

    package_id UUID NOT NULL,  

    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
    onboarding_date TIMESTAMPTZ DEFAULT NOW(),

    created_by UUID NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_by UUID,
    updated_at TIMESTAMPTZ,

    is_deleted BOOLEAN NOT NULL DEFAULT FALSE, 

   
);


-- Search & filtering
CREATE INDEX idx_society_name
ON society_management.societies (society_name);

CREATE INDEX idx_society_status
ON society_management.societies (status)
WHERE is_deleted = FALSE;
