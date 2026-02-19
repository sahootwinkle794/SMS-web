-- Table: identity.users

-- DROP TABLE IF EXISTS identity.users;

CREATE TABLE IF NOT EXISTS identity.users
(
id uuid NOT NULL DEFAULT gen_random_uuid(),
mobile character varying(20) NOT NULL,
name character varying(100),
email character varying(150),
role_unq_id uuid,
status smallint DEFAULT 1,
refresh_token_hash text,
created_by character varying(100),
created_at timestamp without time zone DEFAULT now(),
updated_by character varying(100),
updated_at timestamp without time zone DEFAULT now(),
CONSTRAINT users_pkey PRIMARY KEY (id),
CONSTRAINT users_mobile_key UNIQUE (mobile)
)

TABLESPACE pg_default;

ALTER TABLE IF EXISTS identity.users
OWNER to postgres;
-- Index: idx_users_mobile

DROP INDEX IF EXISTS identity.idx_users_mobile;

CREATE INDEX IF NOT EXISTS idx_users_mobile
ON identity.users USING btree
(mobile COLLATE pg_catalog."default" ASC NULLS LAST)
TABLESPACE pg_default;
-- Index: idx_users_status

DROP INDEX IF EXISTS identity.idx_users_status;

CREATE INDEX IF NOT EXISTS idx_users_status
ON identity.users USING btree
(status ASC NULLS LAST)
TABLESPACE pg_default;