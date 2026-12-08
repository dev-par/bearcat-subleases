-- Sets a user's role ('user' or 'admin') by email. The user table's CHECK constraint
-- rejects any other value, so a typo fails instead of silently writing bad data.
--
-- Clients cannot set a role: Better Auth's admin plugin rejects it on sign-up and
-- updateUser. Until an admin users screen exists, this script is how the first admin is
-- granted; afterwards an admin can change roles through the plugin's setRole endpoint.
--
-- Usage:
--   psql "$DATABASE_URL" -v email=someone@example.com -v role=admin -f scripts/set-user-role.sql
--
-- It prints the updated row. Zero rows means no account has that email; more than one
-- is impossible because user.email is unique.

UPDATE "user"
SET role = :'role'
WHERE lower(email) = lower(:'email')
RETURNING id, email, role;
