-- =============================================
-- Created Date: 2024-06-01
-- Author: Subhabrata Sahoo
-- Update Date: 
-- Update Author: 
-- Schema:society_management
-- Table: society_flat_listings
-- Purpose: Stores flat rental/sale listings
--          across multiple societies
-- =============================================

-- Drop table if exists (removes indexes, constraints, triggers automatically)
DROP TABLE IF EXISTS society_management.society_flat_listings CASCADE;

CREATE TABLE society_management.society_flat_listings (

    -- Primary Identifier (UUID for distributed systems)
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    -- Multi-Society Support (scales for 1000+ societies)
    society_id UUID NOT NULL,

    -- Owner/Member Reference
    member_id UUID NULL,

    -------------------------------------------------
    -- Basic Listing Information
    -------------------------------------------------
    title VARCHAR(255) NOT NULL,
    description TEXT,
    available_from DATE,

    -------------------------------------------------
    -- Pricing Information
    -------------------------------------------------
    rent_amount NUMERIC(12,2) ,
    security_deposit NUMERIC(12,2) ,
    maintenance_amount NUMERIC(12,2) ,
    rent_negotiable BOOLEAN DEFAULT FALSE,

    -------------------------------------------------
    -- Property Details
    -------------------------------------------------
    flat_type VARCHAR(50),             -- e.g., 1BHK, 2BHK, Studio
    bedrooms SMALLINT CHECK (bedrooms >= 0),
    bathrooms SMALLINT CHECK (bathrooms >= 0),
    balconies SMALLINT CHECK (balconies >= 0),
    furnishing_type VARCHAR(50),       -- Furnished / Semi / Unfurnished
    carpet_area INTEGER CHECK (carpet_area > 0),
    area_unit VARCHAR(20),             -- sq_ft / sq_mtr

    -------------------------------------------------
    -- Location (Code Based for Normalization)
    -------------------------------------------------
    country_code INTEGER NOT NULL,     -- ISO numeric country code
    state_code INTEGER NOT NULL,       -- State government code
    district_code INTEGER NOT NULL,    -- District code

    locality VARCHAR(150),
    pincode VARCHAR(10),

    latitude DECIMAL(10,8),
    longitude DECIMAL(11,8),

    -------------------------------------------------
    -- Contact Details
    -------------------------------------------------
    contact_name VARCHAR(150),
    primary_mobile VARCHAR(15),
    alternate_mobile VARCHAR(15),
    email VARCHAR(150),
    whatsapp_available BOOLEAN DEFAULT FALSE,
    preferred_contact_time VARCHAR(100),

    -------------------------------------------------
    -- Visibility & Access Control
    -------------------------------------------------
    is_public BOOLEAN DEFAULT TRUE,
    is_featured BOOLEAN DEFAULT FALSE,
    show_exact_address BOOLEAN DEFAULT FALSE,
    is_contact_public BOOLEAN DEFAULT TRUE,

    -------------------------------------------------
    -- Status Management (Numeric Based)
    -------------------------------------------------
    -- 0 = Draft
    -- 1 = Pending Approval
    -- 2 = Active
    -- 3 = Rented/Sold
    -- 4 = Expired
    -- 5 = Rejected
    status SMALLINT NOT NULL DEFAULT 0,

    expires_at TIMESTAMP,
    published_at TIMESTAMP,
    deleted_at TIMESTAMP,

    -------------------------------------------------
    -- Flexible Additional Structured Data
    -------------------------------------------------
    details JSONB NOT NULL DEFAULT '{}'::jsonb,

    -------------------------------------------------
    -- Audit Fields
    -------------------------------------------------
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ
);


-- Multi-tenant filtering
CREATE INDEX idx_flat_listings_society 
ON society_management.society_flat_listings (society_id);

-- Member listings lookup
CREATE INDEX idx_flat_listings_member 
ON society_management.society_flat_listings (member_id);

-- Status filtering (Active listings)
CREATE INDEX idx_flat_listings_status 
ON society_management.society_flat_listings (status);

-- Location based search
CREATE INDEX idx_flat_listings_location 
ON society_management.society_flat_listings (country_code, state_code, district_code);

-- Geo search optimization
CREATE INDEX idx_flat_listings_geo 
ON society_management.society_flat_listings (latitude, longitude);

-- JSONB index for flexible search
CREATE INDEX idx_flat_listings_details 
ON society_management.society_flat_listings USING GIN (details);

-- Soft delete optimization
CREATE INDEX idx_flat_listings_deleted 
ON society_management.society_flat_listings (deleted_at);

