-- Up Migration

-- A participant picks a starting point when they start their journey, not when
-- they create or join a trip, so the column is empty until then.
ALTER TABLE trip_participants ALTER COLUMN source_location_id DROP NOT NULL;

-- Creating a trip used to store the destination as the owner's starting point,
-- and the down migration below does the same for anyone without one. Clear those
-- placeholders. Starting points that joiners picked are kept: joining always
-- added its own locations row, so a picked one never shares the destination's id.
UPDATE trip_participants tp
SET source_location_id = NULL
FROM trips t
WHERE t.id = tp.trip_row_id
  AND tp.source_location_id = t.destination_location_id;

-- Down Migration

-- NOT NULL needs a value, so fall back to the destination, as create did before.
UPDATE trip_participants tp
SET source_location_id = t.destination_location_id
FROM trips t
WHERE t.id = tp.trip_row_id
  AND tp.source_location_id IS NULL;

ALTER TABLE trip_participants ALTER COLUMN source_location_id SET NOT NULL;
