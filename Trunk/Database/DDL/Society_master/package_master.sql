CREATE TABLE society_master.package_master (
    package_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    package_code VARCHAR(50) NOT NULL UNIQUE,
    package_name VARCHAR(150) NOT NULL,

    billing_cycle VARCHAR(20) CHECK (
        billing_cycle IN ('MONTHLY','QUARTERLY','HALF_YEARLY','YEARLY','CUSTOM')
    ),

    duration_days INTEGER,

    price NUMERIC(12,2) NOT NULL,
	
	allows_trial BOOLEAN DEFAULT FALSE,
    trial_days INTEGER CHECK (trial_days >= 0),

    status SMALLINT NOT NULL DEFAULT 1
        CHECK (status IN (0,1,2)),

    created_by UUID,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_by UUID,
    updated_at TIMESTAMPTZ
);
