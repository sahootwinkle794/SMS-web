-- =============================================
-- Created Date:
-- Author: Bhagyashree Sahoo
-- Update Date: 18-02-2026
-- Updated By: Bhagyashree Sahoo
-- Schema:society_management
-- Table: amenity_tier_category_map
-- Purpose: Stores Tier Category mapping data
-- =============================================

CREATE TABLE society_management.amenity_tier_category_map (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    --tier code from gencode table
    tier_code VARCHAR(50) NOT NULL,
    --category code from gencode table
    category_code VARCHAR(50) NOT NULL,

    display_order INT DEFAULT 0,
    status SMALLINT NOT NULL DEFAULT 1,

    created_by UUID NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_by UUID,
    updated_at TIMESTAMPTZ,

    CONSTRAINT uq_tier_category UNIQUE (tier_code, category_code)

);
