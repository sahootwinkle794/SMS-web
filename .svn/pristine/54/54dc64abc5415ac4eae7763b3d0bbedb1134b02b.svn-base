--
-- PostgreSQL database dump
--

-- Dumped from database version 12.17
-- Dumped by pg_dump version 12.17

-- Started on 2026-01-05 14:33:03

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- TOC entry 8 (class 2615 OID 123361)
-- Name: identity; Type: SCHEMA; Schema: -; Owner: postgres
--

CREATE SCHEMA identity;


ALTER SCHEMA identity OWNER TO postgres;

--
-- TOC entry 3 (class 3079 OID 123299)
-- Name: pgcrypto; Type: EXTENSION; Schema: -; Owner: -
--

CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA public;


--
-- TOC entry 2940 (class 0 OID 0)
-- Dependencies: 3
-- Name: EXTENSION pgcrypto; Type: COMMENT; Schema: -; Owner: 
--

COMMENT ON EXTENSION pgcrypto IS 'cryptographic functions';


--
-- TOC entry 2 (class 3079 OID 123350)
-- Name: uuid-ossp; Type: EXTENSION; Schema: -; Owner: -
--

CREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA public;


--
-- TOC entry 2941 (class 0 OID 0)
-- Dependencies: 2
-- Name: EXTENSION "uuid-ossp"; Type: COMMENT; Schema: -; Owner: 
--

COMMENT ON EXTENSION "uuid-ossp" IS 'generate universally unique identifiers (UUIDs)';


SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 207 (class 1259 OID 123448)
-- Name: menu_master; Type: TABLE; Schema: identity; Owner: postgres
--

CREATE TABLE identity.menu_master (
    menu_unq_id uuid DEFAULT public.gen_random_uuid() NOT NULL,
    menu_code bigint NOT NULL,
    menu_name character varying(200) NOT NULL,
    menu_desc character varying(300),
    parent_menu bigint NOT NULL,
    menu_level integer DEFAULT 1,
    menu_seq integer DEFAULT 1,
    menu_url character varying(300),
    menu_icon text,
    created_by character varying(100),
    created_at timestamp without time zone DEFAULT now(),
    updated_by character varying(100),
    updated_at timestamp without time zone DEFAULT now(),
    status smallint DEFAULT 1
);


ALTER TABLE identity.menu_master OWNER TO postgres;

--
-- TOC entry 206 (class 1259 OID 123375)
-- Name: otp_logs; Type: TABLE; Schema: identity; Owner: postgres
--

CREATE TABLE identity.otp_logs (
    id integer NOT NULL,
    mobile character varying(255) NOT NULL,
    otp character varying(10) NOT NULL,
    expires_at timestamp without time zone NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE identity.otp_logs OWNER TO postgres;

--
-- TOC entry 205 (class 1259 OID 123373)
-- Name: otp_logs_id_seq; Type: SEQUENCE; Schema: identity; Owner: postgres
--

ALTER TABLE identity.otp_logs ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME identity.otp_logs_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- TOC entry 209 (class 1259 OID 123487)
-- Name: role_menu_permissions; Type: TABLE; Schema: identity; Owner: postgres
--

CREATE TABLE identity.role_menu_permissions (
    id uuid DEFAULT public.gen_random_uuid() NOT NULL,
    role_unq_id uuid NOT NULL,
    menu_unq_id uuid NOT NULL,
    can_read boolean DEFAULT false,
    can_write boolean DEFAULT false,
    can_delete boolean DEFAULT false,
    can_approve boolean DEFAULT false
);


ALTER TABLE identity.role_menu_permissions OWNER TO postgres;

--
-- TOC entry 208 (class 1259 OID 123472)
-- Name: roles; Type: TABLE; Schema: identity; Owner: postgres
--

CREATE TABLE identity.roles (
    role_unq_id uuid DEFAULT public.gen_random_uuid() NOT NULL,
    role_code integer NOT NULL,
    role_name character varying(255) NOT NULL,
    status smallint DEFAULT 1 NOT NULL,
    created_by character varying(100),
    created_at timestamp with time zone DEFAULT now(),
    updated_by character varying(100),
    updated_at timestamp with time zone DEFAULT now()
);


ALTER TABLE identity.roles OWNER TO postgres;

--
-- TOC entry 210 (class 1259 OID 139684)
-- Name: users; Type: TABLE; Schema: identity; Owner: postgres
--

CREATE TABLE identity.users (
    id uuid DEFAULT public.gen_random_uuid() NOT NULL,
    mobile character varying(20) NOT NULL,
    name character varying(100),
    email character varying(150),
    role_unq_id uuid,
    status smallint DEFAULT 1,
    refresh_token_hash text,
    created_by character varying(100),
    created_at timestamp without time zone DEFAULT now(),
    updated_by character varying(100),
    updated_at timestamp without time zone DEFAULT now()
);


ALTER TABLE identity.users OWNER TO postgres;

--
-- TOC entry 2931 (class 0 OID 123448)
-- Dependencies: 207
-- Data for Name: menu_master; Type: TABLE DATA; Schema: identity; Owner: postgres
--

COPY identity.menu_master (menu_unq_id, menu_code, menu_name, menu_desc, parent_menu, menu_level, menu_seq, menu_url, menu_icon, created_by, created_at, updated_by, updated_at, status) FROM stdin;
30bdeacf-4010-413c-aa22-0fa09303da1b	102	Access Control	Provides centralized control to manage user access and permissions within the system.	102	1	2	#	settings	admin	2025-12-16 14:38:12.94377	\N	2025-12-30 16:52:26.355663	1
0769d8db-1ebd-4f62-aa92-cbdcad275519	103	Role Setup	Enables administrators to create, modify, and manage roles by defining permissions and access rights for different user groups.	102	2	3	/superAdmin/setup/roleSetup	key	admin	2025-12-16 14:40:59.591487	\N	2025-12-30 16:54:05.482585	1
af2d4721-b036-4e2c-9801-50c7d68df841	104	User Setup	Allows administrators to create, update, and manage user accounts, and assign roles to control system access.	102	2	4	/admin/setup/userSetup	users	admin	2025-12-16 16:03:53.826779	\N	2025-12-30 16:55:14.050033	1
f3e47c18-51d1-44f2-95b3-f90fd48c1e5d	101	Dashboard	Provides a consolidated view of key metrics, activities, and system status for quick monitoring and decision-making.	101	1	1	/admin	dashboard	admin	2025-12-16 14:36:49.499446	\N	2025-12-30 16:55:51.511457	1
75ec33e9-28bf-4962-bb55-149a45eb282d	105	Menu Control	string	105	1	5	#	shield	admin	2026-01-02 17:10:21.230222	\N	2026-01-02 17:10:21.230222	1
60ee75e2-eeb2-4113-b2b7-1b4f27488ead	107	Role Permissions	string	105	2	7	/superAdmin/menuManagement/rolePermission	lock	admin	2026-01-02 17:12:50.839585	\N	2026-01-02 17:12:50.839585	1
8f5cb867-b3cb-41a6-93bc-4f4f5b83c284	106	Menu Setup	string	105	2	6	/superAdmin/menuManagement/menuSetup	list	admin	2026-01-02 17:11:41.831503	\N	2026-01-02 17:11:41.831503	1
4438cc8c-d6f4-4f5f-84b3-8913ea64e2b1	108	Reports	string	108	1	8	/#	report	admin	2026-01-02 17:15:36.581639	\N	2026-01-02 17:15:36.581639	1
\.


--
-- TOC entry 2930 (class 0 OID 123375)
-- Dependencies: 206
-- Data for Name: otp_logs; Type: TABLE DATA; Schema: identity; Owner: postgres
--

COPY identity.otp_logs (id, mobile, otp, expires_at, created_at) FROM stdin;
\.


--
-- TOC entry 2933 (class 0 OID 123487)
-- Dependencies: 209
-- Data for Name: role_menu_permissions; Type: TABLE DATA; Schema: identity; Owner: postgres
--

COPY identity.role_menu_permissions (id, role_unq_id, menu_unq_id, can_read, can_write, can_delete, can_approve) FROM stdin;
99078df8-22ba-489e-a379-90c75be58ead	7cf950ed-7303-4f1e-9b24-a522b2c92861	f3e47c18-51d1-44f2-95b3-f90fd48c1e5d	t	t	t	t
07b6aaf7-3e99-4501-aa07-03f69d30c7a8	7cf950ed-7303-4f1e-9b24-a522b2c92861	30bdeacf-4010-413c-aa22-0fa09303da1b	t	t	t	t
a916eba6-1bd0-44ac-b9b7-3ad238c99830	7cf950ed-7303-4f1e-9b24-a522b2c92861	0769d8db-1ebd-4f62-aa92-cbdcad275519	t	t	f	t
f4028819-6ca1-412b-9891-81796d1ca3f8	7cf950ed-7303-4f1e-9b24-a522b2c92861	af2d4721-b036-4e2c-9801-50c7d68df841	t	t	f	t
30ad9da3-3bb1-4d74-87c0-564fbc00fda4	7cf950ed-7303-4f1e-9b24-a522b2c92861	75ec33e9-28bf-4962-bb55-149a45eb282d	t	t	t	t
e8a1d2b9-195c-4c87-b719-4c3cac091143	7cf950ed-7303-4f1e-9b24-a522b2c92861	8f5cb867-b3cb-41a6-93bc-4f4f5b83c284	t	t	f	t
467cdd9c-3dbc-4c9f-8e36-9015d4be3575	7cf950ed-7303-4f1e-9b24-a522b2c92861	60ee75e2-eeb2-4113-b2b7-1b4f27488ead	t	t	f	t
8f88e037-06e9-4500-b65a-7eb681600aad	e2dadb29-fcf3-40b7-8e51-3ce7741061df	f3e47c18-51d1-44f2-95b3-f90fd48c1e5d	t	t	t	t
d2cbd3c7-eac3-4525-af8c-93d33bba09e0	e2dadb29-fcf3-40b7-8e51-3ce7741061df	30bdeacf-4010-413c-aa22-0fa09303da1b	t	t	t	t
6dcf7f0c-b632-4e33-bb17-841a3efa5d11	e2dadb29-fcf3-40b7-8e51-3ce7741061df	0769d8db-1ebd-4f62-aa92-cbdcad275519	f	f	f	f
d8530042-4b82-496b-8d00-e3bd0303cfb3	e2dadb29-fcf3-40b7-8e51-3ce7741061df	af2d4721-b036-4e2c-9801-50c7d68df841	t	t	f	t
0bb783f0-a88f-4427-b13f-d10472f323d5	e2dadb29-fcf3-40b7-8e51-3ce7741061df	4438cc8c-d6f4-4f5f-84b3-8913ea64e2b1	t	t	t	t
\.


--
-- TOC entry 2932 (class 0 OID 123472)
-- Dependencies: 208
-- Data for Name: roles; Type: TABLE DATA; Schema: identity; Owner: postgres
--

COPY identity.roles (role_unq_id, role_code, role_name, status, created_by, created_at, updated_by, updated_at) FROM stdin;
7cf950ed-7303-4f1e-9b24-a522b2c92861	1	Super Admin	1	admin-user	2025-12-16 14:56:11.618772+05:30	\N	2025-12-16 14:56:11.618772+05:30
e2dadb29-fcf3-40b7-8e51-3ce7741061df	2	Admin	1	admin-user	2025-12-16 15:58:21.572875+05:30	\N	2025-12-16 15:58:21.572875+05:30
\.


--
-- TOC entry 2934 (class 0 OID 139684)
-- Dependencies: 210
-- Data for Name: users; Type: TABLE DATA; Schema: identity; Owner: postgres
--

COPY identity.users (id, mobile, name, email, role_unq_id, status, refresh_token_hash, created_by, created_at, updated_by, updated_at) FROM stdin;
85e37426-2fee-42c8-9ef4-286bd1091ff5	7735356410	Debashish Jyotish	debashish.jyotish@silicontechlab.com	7cf950ed-7303-4f1e-9b24-a522b2c92861	1	$2b$10$nA.BpYonP40ODM1/z0EvyebwsNa22q9vposHoPBKA6xzH6yyevw2K	\N	2025-12-31 18:06:07.184967	admin	2026-01-05 14:12:21.454856
ead92edd-175a-43bc-af1e-5426259dc253	7008098221	Aditya Nayak	aditya.nayak@gmail.com	e2dadb29-fcf3-40b7-8e51-3ce7741061df	1	$2b$10$NHm58zBHzSLz1tt1wNM88OKfPMaMU9UocYmmISrrtvLaU6BFAy50O	\N	2026-01-02 12:18:43.516505	admin	2026-01-05 12:30:57.481442
\.


--
-- TOC entry 2942 (class 0 OID 0)
-- Dependencies: 205
-- Name: otp_logs_id_seq; Type: SEQUENCE SET; Schema: identity; Owner: postgres
--

SELECT pg_catalog.setval('identity.otp_logs_id_seq', 111, true);


--
-- TOC entry 2780 (class 2606 OID 123463)
-- Name: menu_master menu_master_menu_code_key; Type: CONSTRAINT; Schema: identity; Owner: postgres
--

ALTER TABLE ONLY identity.menu_master
    ADD CONSTRAINT menu_master_menu_code_key UNIQUE (menu_code);


--
-- TOC entry 2782 (class 2606 OID 123461)
-- Name: menu_master menu_master_pkey; Type: CONSTRAINT; Schema: identity; Owner: postgres
--

ALTER TABLE ONLY identity.menu_master
    ADD CONSTRAINT menu_master_pkey PRIMARY KEY (menu_unq_id);


--
-- TOC entry 2775 (class 2606 OID 123380)
-- Name: otp_logs otp_logs_pkey; Type: CONSTRAINT; Schema: identity; Owner: postgres
--

ALTER TABLE ONLY identity.otp_logs
    ADD CONSTRAINT otp_logs_pkey PRIMARY KEY (id);


--
-- TOC entry 2791 (class 2606 OID 123496)
-- Name: role_menu_permissions role_menu_permissions_pkey; Type: CONSTRAINT; Schema: identity; Owner: postgres
--

ALTER TABLE ONLY identity.role_menu_permissions
    ADD CONSTRAINT role_menu_permissions_pkey PRIMARY KEY (id);


--
-- TOC entry 2793 (class 2606 OID 123498)
-- Name: role_menu_permissions role_menu_permissions_role_unq_id_menu_unq_id_key; Type: CONSTRAINT; Schema: identity; Owner: postgres
--

ALTER TABLE ONLY identity.role_menu_permissions
    ADD CONSTRAINT role_menu_permissions_role_unq_id_menu_unq_id_key UNIQUE (role_unq_id, menu_unq_id);


--
-- TOC entry 2785 (class 2606 OID 123480)
-- Name: roles roles_pkey; Type: CONSTRAINT; Schema: identity; Owner: postgres
--

ALTER TABLE ONLY identity.roles
    ADD CONSTRAINT roles_pkey PRIMARY KEY (role_unq_id);


--
-- TOC entry 2787 (class 2606 OID 123482)
-- Name: roles roles_role_code_key; Type: CONSTRAINT; Schema: identity; Owner: postgres
--

ALTER TABLE ONLY identity.roles
    ADD CONSTRAINT roles_role_code_key UNIQUE (role_code);


--
-- TOC entry 2789 (class 2606 OID 123484)
-- Name: roles roles_role_name_key; Type: CONSTRAINT; Schema: identity; Owner: postgres
--

ALTER TABLE ONLY identity.roles
    ADD CONSTRAINT roles_role_name_key UNIQUE (role_name);


--
-- TOC entry 2797 (class 2606 OID 139697)
-- Name: users users_mobile_key; Type: CONSTRAINT; Schema: identity; Owner: postgres
--

ALTER TABLE ONLY identity.users
    ADD CONSTRAINT users_mobile_key UNIQUE (mobile);


--
-- TOC entry 2799 (class 2606 OID 139695)
-- Name: users users_pkey; Type: CONSTRAINT; Schema: identity; Owner: postgres
--

ALTER TABLE ONLY identity.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- TOC entry 2776 (class 1259 OID 123469)
-- Name: idx_menu_name; Type: INDEX; Schema: identity; Owner: postgres
--

CREATE INDEX idx_menu_name ON identity.menu_master USING btree (menu_name);


--
-- TOC entry 2777 (class 1259 OID 123471)
-- Name: idx_parent_menu; Type: INDEX; Schema: identity; Owner: postgres
--

CREATE INDEX idx_parent_menu ON identity.menu_master USING btree (parent_menu);


--
-- TOC entry 2783 (class 1259 OID 123485)
-- Name: idx_roles_role_name; Type: INDEX; Schema: identity; Owner: postgres
--

CREATE INDEX idx_roles_role_name ON identity.roles USING btree (role_name);


--
-- TOC entry 2778 (class 1259 OID 123470)
-- Name: idx_status; Type: INDEX; Schema: identity; Owner: postgres
--

CREATE INDEX idx_status ON identity.menu_master USING btree (status);


--
-- TOC entry 2794 (class 1259 OID 139698)
-- Name: idx_users_mobile; Type: INDEX; Schema: identity; Owner: postgres
--

CREATE INDEX idx_users_mobile ON identity.users USING btree (mobile);


--
-- TOC entry 2795 (class 1259 OID 139699)
-- Name: idx_users_status; Type: INDEX; Schema: identity; Owner: postgres
--

CREATE INDEX idx_users_status ON identity.users USING btree (status);


--
-- TOC entry 2800 (class 2606 OID 123464)
-- Name: menu_master fk_parent_menu; Type: FK CONSTRAINT; Schema: identity; Owner: postgres
--

ALTER TABLE ONLY identity.menu_master
    ADD CONSTRAINT fk_parent_menu FOREIGN KEY (parent_menu) REFERENCES identity.menu_master(menu_code) ON DELETE SET NULL;


--
-- TOC entry 2802 (class 2606 OID 123504)
-- Name: role_menu_permissions role_menu_permissions_menu_unq_id_fkey; Type: FK CONSTRAINT; Schema: identity; Owner: postgres
--

ALTER TABLE ONLY identity.role_menu_permissions
    ADD CONSTRAINT role_menu_permissions_menu_unq_id_fkey FOREIGN KEY (menu_unq_id) REFERENCES identity.menu_master(menu_unq_id) ON DELETE CASCADE;


--
-- TOC entry 2801 (class 2606 OID 123499)
-- Name: role_menu_permissions role_menu_permissions_role_unq_id_fkey; Type: FK CONSTRAINT; Schema: identity; Owner: postgres
--

ALTER TABLE ONLY identity.role_menu_permissions
    ADD CONSTRAINT role_menu_permissions_role_unq_id_fkey FOREIGN KEY (role_unq_id) REFERENCES identity.roles(role_unq_id) ON DELETE CASCADE;


-- Completed on 2026-01-05 14:33:03

--
-- PostgreSQL database dump complete
--

