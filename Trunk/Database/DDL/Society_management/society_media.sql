-- ======================================================
-- Schema:society_management
-- Table: society_media
-- Purpose: Generic media storage for any entity/module
-- Supports: Flats, Members, Complaints, Notices, etc.
-- ======================================================

CREATE TABLE society_management.society_media (

    -- Primary Identifier
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    -- Multi-Society Isolation (Critical for 1000+ societies)
    society_id UUID NOT NULL,

    ---------------------------------------------------------
    -- Generic Entity Mapping (Polymorphic Association)
    ---------------------------------------------------------
    entity_type VARCHAR(50) NOT NULL,  
    -- Example values:
    -- 'flat_listing'
    -- 'member'
    -- 'complaint'
    -- 'notice'
    -- 'invoice'

    entity_id UUID NOT NULL,
    -- ID of record in respective table

    ---------------------------------------------------------
    -- Media Information
    ---------------------------------------------------------
    media_type SMALLINT NOT NULL,
    -- 1 = Image
    -- 2 = Video
    -- 3 = Document
    -- 4 = Audio

    file_name VARCHAR(255) NOT NULL,
    file_path TEXT NOT NULL,              -- S3 / CDN / Storage path
    file_size BIGINT,                     -- in bytes
    mime_type VARCHAR(100),               -- image/jpeg, video/mp4 etc.
    file_extension VARCHAR(20),

    ---------------------------------------------------------
    -- Display & Ordering
    ---------------------------------------------------------
    is_primary BOOLEAN DEFAULT FALSE,     -- Cover image
    display_order INTEGER DEFAULT 0,      -- Sorting

    ---------------------------------------------------------
    -- Status Control
    ---------------------------------------------------------
    status SMALLINT NOT NULL DEFAULT 1,
    -- 0 = Inactive
    -- 1 = Active
    -- 2 = Deleted

    deleted_at TIMESTAMP,

    ---------------------------------------------------------
    -- Metadata (Flexible Storage)
    ---------------------------------------------------------
    metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
    -- Example:
    -- { "width": 1080, "height": 720, "duration": 120 }

    ---------------------------------------------------------
    -- Audit Fields
    ---------------------------------------------------------
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Fast lookup by society
CREATE INDEX idx_media_society 
ON society_management.society_media (society_id);

-- Fast lookup by entity
CREATE INDEX idx_media_entity 
ON society_management.society_media (entity_type, entity_id);

-- Filter active media
CREATE INDEX idx_media_status 
ON society_management.society_media (status);

-- Sorting optimization
CREATE INDEX idx_media_display_order 
ON society_management.society_media (entity_id, display_order);

-- JSON search capability
CREATE INDEX idx_media_metadata 
ON society_management.society_media USING GIN (metadata);

-- Soft delete optimization
CREATE INDEX idx_media_deleted 
ON society_management.society_media (deleted_at);

