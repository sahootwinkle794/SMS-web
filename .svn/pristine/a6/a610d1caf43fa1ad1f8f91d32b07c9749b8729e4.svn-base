--
-- PostgreSQL database dump
--

-- Dumped from database version 12.17
-- Dumped by pg_dump version 12.17

-- Started on 2026-01-06 13:09:19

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
-- TOC entry 2931 (class 0 OID 123448)
-- Dependencies: 207
-- Data for Name: menu_master; Type: TABLE DATA; Schema: identity; Owner: postgres
--

INSERT INTO identity.menu_master (menu_unq_id, menu_code, menu_name, menu_desc, parent_menu, menu_level, menu_seq, menu_url, menu_icon, created_by, created_at, updated_by, updated_at, status) VALUES ('30bdeacf-4010-413c-aa22-0fa09303da1b', 102, 'Access Control', 'Provides centralized control to manage user access and permissions within the system.', 102, 1, 2, '#', 'settings', 'admin', '2025-12-16 14:38:12.94377', NULL, '2025-12-30 16:52:26.355663', 1);
INSERT INTO identity.menu_master (menu_unq_id, menu_code, menu_name, menu_desc, parent_menu, menu_level, menu_seq, menu_url, menu_icon, created_by, created_at, updated_by, updated_at, status) VALUES ('0769d8db-1ebd-4f62-aa92-cbdcad275519', 103, 'Role Setup', 'Enables administrators to create, modify, and manage roles by defining permissions and access rights for different user groups.', 102, 2, 3, '/superAdmin/setup/roleSetup', 'key', 'admin', '2025-12-16 14:40:59.591487', NULL, '2025-12-30 16:54:05.482585', 1);
INSERT INTO identity.menu_master (menu_unq_id, menu_code, menu_name, menu_desc, parent_menu, menu_level, menu_seq, menu_url, menu_icon, created_by, created_at, updated_by, updated_at, status) VALUES ('af2d4721-b036-4e2c-9801-50c7d68df841', 104, 'User Setup', 'Allows administrators to create, update, and manage user accounts, and assign roles to control system access.', 102, 2, 4, '/admin/setup/userSetup', 'users', 'admin', '2025-12-16 16:03:53.826779', NULL, '2025-12-30 16:55:14.050033', 1);
INSERT INTO identity.menu_master (menu_unq_id, menu_code, menu_name, menu_desc, parent_menu, menu_level, menu_seq, menu_url, menu_icon, created_by, created_at, updated_by, updated_at, status) VALUES ('f3e47c18-51d1-44f2-95b3-f90fd48c1e5d', 101, 'Dashboard', 'Provides a consolidated view of key metrics, activities, and system status for quick monitoring and decision-making.', 101, 1, 1, '/admin', 'dashboard', 'admin', '2025-12-16 14:36:49.499446', NULL, '2025-12-30 16:55:51.511457', 1);
INSERT INTO identity.menu_master (menu_unq_id, menu_code, menu_name, menu_desc, parent_menu, menu_level, menu_seq, menu_url, menu_icon, created_by, created_at, updated_by, updated_at, status) VALUES ('75ec33e9-28bf-4962-bb55-149a45eb282d', 105, 'Menu Control', 'string', 105, 1, 5, '#', 'shield', 'admin', '2026-01-02 17:10:21.230222', NULL, '2026-01-02 17:10:21.230222', 1);
INSERT INTO identity.menu_master (menu_unq_id, menu_code, menu_name, menu_desc, parent_menu, menu_level, menu_seq, menu_url, menu_icon, created_by, created_at, updated_by, updated_at, status) VALUES ('60ee75e2-eeb2-4113-b2b7-1b4f27488ead', 107, 'Role Permissions', 'string', 105, 2, 7, '/superAdmin/menuManagement/rolePermission', 'lock', 'admin', '2026-01-02 17:12:50.839585', NULL, '2026-01-02 17:12:50.839585', 1);
INSERT INTO identity.menu_master (menu_unq_id, menu_code, menu_name, menu_desc, parent_menu, menu_level, menu_seq, menu_url, menu_icon, created_by, created_at, updated_by, updated_at, status) VALUES ('8f5cb867-b3cb-41a6-93bc-4f4f5b83c284', 106, 'Menu Setup', 'string', 105, 2, 6, '/superAdmin/menuManagement/menuSetup', 'list', 'admin', '2026-01-02 17:11:41.831503', NULL, '2026-01-02 17:11:41.831503', 1);
INSERT INTO identity.menu_master (menu_unq_id, menu_code, menu_name, menu_desc, parent_menu, menu_level, menu_seq, menu_url, menu_icon, created_by, created_at, updated_by, updated_at, status) VALUES ('4438cc8c-d6f4-4f5f-84b3-8913ea64e2b1', 108, 'Reports', 'string', 108, 1, 8, '/#', 'report', 'admin', '2026-01-02 17:15:36.581639', NULL, '2026-01-02 17:15:36.581639', 1);
INSERT INTO identity.menu_master (menu_unq_id, menu_code, menu_name, menu_desc, parent_menu, menu_level, menu_seq, menu_url, menu_icon, created_by, created_at, updated_by, updated_at, status) VALUES ('e651d9e9-d36f-46f3-b1f1-43de6d08551d', 100, 'Dashboard', 'Centralized dashboard for managing users, permissions, and system operations.', 100, 1, 1, '/superAdmin', 'dashboard', 'admin', '2026-01-06 11:03:18.247983', NULL, '2026-01-06 11:03:18.247983', 1);


--
-- TOC entry 2930 (class 0 OID 123375)
-- Dependencies: 206
-- Data for Name: otp_logs; Type: TABLE DATA; Schema: identity; Owner: postgres
--



--
-- TOC entry 2933 (class 0 OID 123487)
-- Dependencies: 209
-- Data for Name: role_menu_permissions; Type: TABLE DATA; Schema: identity; Owner: postgres
--

INSERT INTO identity.role_menu_permissions (id, role_unq_id, menu_unq_id, can_read, can_write, can_delete, can_approve) VALUES ('07b6aaf7-3e99-4501-aa07-03f69d30c7a8', '7cf950ed-7303-4f1e-9b24-a522b2c92861', '30bdeacf-4010-413c-aa22-0fa09303da1b', true, true, true, true);
INSERT INTO identity.role_menu_permissions (id, role_unq_id, menu_unq_id, can_read, can_write, can_delete, can_approve) VALUES ('a916eba6-1bd0-44ac-b9b7-3ad238c99830', '7cf950ed-7303-4f1e-9b24-a522b2c92861', '0769d8db-1ebd-4f62-aa92-cbdcad275519', true, true, false, true);
INSERT INTO identity.role_menu_permissions (id, role_unq_id, menu_unq_id, can_read, can_write, can_delete, can_approve) VALUES ('f4028819-6ca1-412b-9891-81796d1ca3f8', '7cf950ed-7303-4f1e-9b24-a522b2c92861', 'af2d4721-b036-4e2c-9801-50c7d68df841', true, true, false, true);
INSERT INTO identity.role_menu_permissions (id, role_unq_id, menu_unq_id, can_read, can_write, can_delete, can_approve) VALUES ('30ad9da3-3bb1-4d74-87c0-564fbc00fda4', '7cf950ed-7303-4f1e-9b24-a522b2c92861', '75ec33e9-28bf-4962-bb55-149a45eb282d', true, true, true, true);
INSERT INTO identity.role_menu_permissions (id, role_unq_id, menu_unq_id, can_read, can_write, can_delete, can_approve) VALUES ('e8a1d2b9-195c-4c87-b719-4c3cac091143', '7cf950ed-7303-4f1e-9b24-a522b2c92861', '8f5cb867-b3cb-41a6-93bc-4f4f5b83c284', true, true, false, true);
INSERT INTO identity.role_menu_permissions (id, role_unq_id, menu_unq_id, can_read, can_write, can_delete, can_approve) VALUES ('467cdd9c-3dbc-4c9f-8e36-9015d4be3575', '7cf950ed-7303-4f1e-9b24-a522b2c92861', '60ee75e2-eeb2-4113-b2b7-1b4f27488ead', true, true, false, true);
INSERT INTO identity.role_menu_permissions (id, role_unq_id, menu_unq_id, can_read, can_write, can_delete, can_approve) VALUES ('8f88e037-06e9-4500-b65a-7eb681600aad', 'e2dadb29-fcf3-40b7-8e51-3ce7741061df', 'f3e47c18-51d1-44f2-95b3-f90fd48c1e5d', true, true, true, true);
INSERT INTO identity.role_menu_permissions (id, role_unq_id, menu_unq_id, can_read, can_write, can_delete, can_approve) VALUES ('d2cbd3c7-eac3-4525-af8c-93d33bba09e0', 'e2dadb29-fcf3-40b7-8e51-3ce7741061df', '30bdeacf-4010-413c-aa22-0fa09303da1b', true, true, true, true);
INSERT INTO identity.role_menu_permissions (id, role_unq_id, menu_unq_id, can_read, can_write, can_delete, can_approve) VALUES ('6dcf7f0c-b632-4e33-bb17-841a3efa5d11', 'e2dadb29-fcf3-40b7-8e51-3ce7741061df', '0769d8db-1ebd-4f62-aa92-cbdcad275519', false, false, false, false);
INSERT INTO identity.role_menu_permissions (id, role_unq_id, menu_unq_id, can_read, can_write, can_delete, can_approve) VALUES ('d8530042-4b82-496b-8d00-e3bd0303cfb3', 'e2dadb29-fcf3-40b7-8e51-3ce7741061df', 'af2d4721-b036-4e2c-9801-50c7d68df841', true, true, false, true);
INSERT INTO identity.role_menu_permissions (id, role_unq_id, menu_unq_id, can_read, can_write, can_delete, can_approve) VALUES ('0bb783f0-a88f-4427-b13f-d10472f323d5', 'e2dadb29-fcf3-40b7-8e51-3ce7741061df', '4438cc8c-d6f4-4f5f-84b3-8913ea64e2b1', true, true, true, true);
INSERT INTO identity.role_menu_permissions (id, role_unq_id, menu_unq_id, can_read, can_write, can_delete, can_approve) VALUES ('0c4db0c6-a4b9-41c0-bb13-31d1f186d2c0', '7cf950ed-7303-4f1e-9b24-a522b2c92861', 'e651d9e9-d36f-46f3-b1f1-43de6d08551d', true, true, true, true);


--
-- TOC entry 2932 (class 0 OID 123472)
-- Dependencies: 208
-- Data for Name: roles; Type: TABLE DATA; Schema: identity; Owner: postgres
--

INSERT INTO identity.roles (role_unq_id, role_code, role_name, status, created_by, created_at, updated_by, updated_at) VALUES ('7cf950ed-7303-4f1e-9b24-a522b2c92861', 1, 'Super Admin', 1, 'admin-user', '2025-12-16 14:56:11.618772+05:30', NULL, '2025-12-16 14:56:11.618772+05:30');
INSERT INTO identity.roles (role_unq_id, role_code, role_name, status, created_by, created_at, updated_by, updated_at) VALUES ('e2dadb29-fcf3-40b7-8e51-3ce7741061df', 2, 'Admin', 1, 'admin-user', '2025-12-16 15:58:21.572875+05:30', NULL, '2025-12-16 15:58:21.572875+05:30');
INSERT INTO identity.roles (role_unq_id, role_code, role_name, status, created_by, created_at, updated_by, updated_at) VALUES ('3f95507b-f0d2-40a6-b054-fa74189e4a65', 3, 'SOCIETY ADMIN', 1, 'admin-user', '2026-01-05 18:42:16.748858+05:30', NULL, '2026-01-05 18:42:16.748858+05:30');


--
-- TOC entry 2934 (class 0 OID 139684)
-- Dependencies: 210
-- Data for Name: users; Type: TABLE DATA; Schema: identity; Owner: postgres
--

INSERT INTO identity.users (id, mobile, name, email, role_unq_id, status, refresh_token_hash, created_by, created_at, updated_by, updated_at) VALUES ('ead92edd-175a-43bc-af1e-5426259dc253', '7008098221', 'Aditya Nayak', 'aditya.nayak@gmail.com', 'e2dadb29-fcf3-40b7-8e51-3ce7741061df', 1, ' ', NULL, '2026-01-02 12:18:43.516505', 'admin', '2026-01-05 14:36:44.777245');
INSERT INTO identity.users (id, mobile, name, email, role_unq_id, status, refresh_token_hash, created_by, created_at, updated_by, updated_at) VALUES ('485bcb99-836f-4355-a554-3248aa5d21e1', '9437691593', 'Block Me', 'block.me@tcs.com', '3f95507b-f0d2-40a6-b054-fa74189e4a65', 1, ' ', NULL, '2026-01-05 16:51:07.39326', 'admin', '2026-01-06 11:47:33.454806');
INSERT INTO identity.users (id, mobile, name, email, role_unq_id, status, refresh_token_hash, created_by, created_at, updated_by, updated_at) VALUES ('85e37426-2fee-42c8-9ef4-286bd1091ff5', '7735356410', 'Debashish Jyotish', 'debashish.jyotish@silicontechlab.com', '7cf950ed-7303-4f1e-9b24-a522b2c92861', 1, '$2b$10$xDRA79s63MeVwyyJXr7Q/eKuqSnsKM8bfkSKszeyI2e3a9IiYvV0C', NULL, '2025-12-31 18:06:07.184967', 'admin', '2026-01-06 12:12:44.780095');
INSERT INTO identity.users (id, mobile, name, email, role_unq_id, status, refresh_token_hash, created_by, created_at, updated_by, updated_at) VALUES ('f555fd36-8e82-4324-adb2-0eb4928f1a55', '9876543210', NULL, NULL, NULL, 1, '$2b$10$G4A2ee2O.pUwtKo3nTqqFuBw6o8SyY6F7z.rW.nn7X2p5B84QCLnC', NULL, '2026-01-06 12:36:05.522592', NULL, '2026-01-06 12:36:05.859123');


--
-- TOC entry 2940 (class 0 OID 0)
-- Dependencies: 205
-- Name: otp_logs_id_seq; Type: SEQUENCE SET; Schema: identity; Owner: postgres
--

SELECT pg_catalog.setval('identity.otp_logs_id_seq', 125, true);


-- Completed on 2026-01-06 13:09:20

--
-- PostgreSQL database dump complete
--

