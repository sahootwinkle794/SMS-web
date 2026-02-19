-- Table: identity.otp_logs

DROP TABLE IF EXISTS identity.otp_logs;

CREATE TABLE IF NOT EXISTS identity.otp_logs
(
    id Bigserial NOT NULL,
    mobile character varying(255) NOT NULL,
    otp character varying(10) NOT NULL,
    expires_at timestamp without time zone NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT otp_logs_pkey PRIMARY KEY (id)
)

TABLESPACE pg_default;