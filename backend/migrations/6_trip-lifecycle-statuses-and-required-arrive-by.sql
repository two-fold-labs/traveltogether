-- Up Migration

-- Rename old statuses between dropping the old constraint (which rejects
-- the new names) and adding the new one (which rejects the old names).
-- On a trips table with no rows these updates change nothing.
ALTER TABLE trips DROP CONSTRAINT trips_status_check;

UPDATE trips SET status = 'active' WHERE status = 'started';
UPDATE trips SET status = 'completed' WHERE status = 'ended';

ALTER TABLE trips
  ADD CONSTRAINT trips_status_check
  CHECK (status IN ('created', 'active', 'completed', 'cancelled', 'expired'));

-- No backfill: there is no correct arrive_by to invent. Assumes no trip has
-- a NULL arrive_by; if one does, SET NOT NULL fails and the migration rolls
-- back. Fix or delete those rows first.
ALTER TABLE trips ALTER COLUMN arrive_by SET NOT NULL;

-- Down Migration

ALTER TABLE trips ALTER COLUMN arrive_by DROP NOT NULL;

-- Reverse the up renames. cancelled and expired have no old equivalent, so
-- they are not mapped: assumes no trip has either status; if one does, adding
-- the old constraint fails and the down rolls back.
ALTER TABLE trips DROP CONSTRAINT trips_status_check;

UPDATE trips SET status = 'started' WHERE status = 'active';
UPDATE trips SET status = 'ended' WHERE status = 'completed';

ALTER TABLE trips
  ADD CONSTRAINT trips_status_check
  CHECK (status IN ('created', 'started', 'ended'));
