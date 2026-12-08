-- Sets a user's role ('user' or 'admin') by email. The user table's CHECK constraint
-- rejects any other value, so a typo fails instead of silently writing bad data.
--
-- The role is deliberately not settable from the app (Better Auth additionalFields has
-- input: false), so this script is the only way to grant or revoke admin.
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
