import { getDb } from '#config/db.js';

import {
  FINAL_TRIP_STATUSES,
  TRIP_LIST_LIMIT,
  TRIP_STATUS,
  type TripListView,
} from './trip.constants.js';
import type {
  LocationRow,
  TripParticipantRow,
  TripParticipantWithNameRow,
  TripRow,
  TripWithDestinationAndHostRow,
  TripWithDestinationAndOverdueRow,
} from './trip.types.js';

interface InsertLocationInput {
  name: string;
  address: string;
  lat: number;
  lng: number;
}

interface InsertTripInput {
  tripId: string;
  name: string;
  arriveBy: Date;
  createdBy: string;
  destinationLocationId: string;
}

interface InsertTripParticipantInput {
  tripRowId: string;
  userId: string;
  isOwner: boolean;
  sourceLocationId: string;
}

const insertLocation = async ({
  name,
  address,
  lat,
  lng,
}: InsertLocationInput) => {
  const db = getDb();

  const result = await db.query<LocationRow>(
    `INSERT INTO locations (name, address, latitude, longitude)
       VALUES ($1, $2, $3, $4)
       RETURNING id, name, address, latitude, longitude`,
    [name, address, lat, lng],
  );

  const location = result.rows[0];

  if (!location) {
    throw new Error('Failed to insert location');
  }

  return location;
};

const insertTrip = async ({
  tripId,
  name,
  arriveBy,
  createdBy,
  destinationLocationId,
}: InsertTripInput) => {
  const db = getDb();

  const result = await db.query<TripRow>(
    `INSERT INTO trips (
        trip_id, name, arrive_by,
        destination_location_id, created_by)
      VALUES ($1, $2, $3, $4, $5)
      ON CONFLICT (trip_id) DO NOTHING
      RETURNING id, trip_id, name, arrive_by, status, created_at, started_at, ended_at, destination_location_id, created_by`,
    [tripId, name, arriveBy, destinationLocationId, createdBy],
  );

  // undefined means trip_id already exists; the caller retries with a new ID.
  return result.rows[0];
};

const insertTripParticipant = async ({
  tripRowId,
  userId,
  isOwner,
  sourceLocationId,
}: InsertTripParticipantInput) => {
  const db = getDb();
  const text = `INSERT INTO trip_participants (
                  trip_row_id, user_id, is_owner, source_location_id)
                VALUES ($1, $2, $3, $4)
                ON CONFLICT (trip_row_id, user_id) DO NOTHING
                RETURNING id, trip_row_id, user_id, is_owner, joined_at, source_location_id`;
  const values = [tripRowId, userId, isOwner, sourceLocationId];

  const result = await db.query<TripParticipantRow>(text, values);

  // undefined means this user is already on the trip.
  return result.rows[0];
};

// A `created` trip past arrive_by + grace is overdue. The service reports it
// with the effective status `expired`. Evaluated by the database so every
// query uses the same clock. Both arguments are placeholders such as '$2',
// never user input; the caller binds the grace hours and TRIP_STATUS.CREATED.
const overdueCondition = (
  graceHoursParam: string,
  createdStatusParam: string,
) =>
  `(t.status = ${createdStatusParam} AND now() >= t.arrive_by + make_interval(hours => ${graceHoursParam}))`;

const toTripWithLocation = (row: TripWithDestinationAndOverdueRow) => {
  const trip: TripRow = {
    id: row.id,
    trip_id: row.trip_id,
    name: row.name,
    arrive_by: row.arrive_by,
    status: row.status,
    created_at: row.created_at,
    started_at: row.started_at,
    ended_at: row.ended_at,
    destination_location_id: row.destination_location_id,
    created_by: row.created_by,
  };

  const location: LocationRow = {
    id: row.location_id,
    name: row.location_name,
    address: row.location_address,
    latitude: row.location_latitude,
    longitude: row.location_longitude,
  };

  return { trip, location, isOverdue: row.is_overdue };
};

const findTripWithDestinationByTripId = async (
  tripId: string,
  overdueGraceHours: number,
) => {
  const db = getDb();

  const result = await db.query<TripWithDestinationAndOverdueRow>(
    `SELECT
       t.id, t.trip_id, t.name, t.arrive_by, t.status, t.created_at,
       t.started_at, t.ended_at, t.destination_location_id, t.created_by,
       l.id AS location_id,
       l.name AS location_name,
       l.address AS location_address,
       l.latitude AS location_latitude,
       l.longitude AS location_longitude,
       ${overdueCondition('$2', '$3')} AS is_overdue
     FROM trips t
     INNER JOIN locations l ON l.id = t.destination_location_id
     WHERE t.trip_id = $1`,
    [tripId, overdueGraceHours, TRIP_STATUS.CREATED],
  );

  const row = result.rows[0];

  if (!row) {
    return undefined;
  }

  return toTripWithLocation(row);
};

const findTripWithDestinationAndHostByTripId = async (
  tripId: string,
  overdueGraceHours: number,
) => {
  const db = getDb();

  const result = await db.query<TripWithDestinationAndHostRow>(
    `SELECT
       t.id, t.trip_id, t.name, t.arrive_by, t.status, t.created_at,
       t.started_at, t.ended_at, t.destination_location_id, t.created_by,
       l.id AS location_id,
       l.name AS location_name,
       l.address AS location_address,
       l.latitude AS location_latitude,
       l.longitude AS location_longitude,
       ${overdueCondition('$2', '$3')} AS is_overdue,
       u.name AS host_name
     FROM trips t
     INNER JOIN locations l ON l.id = t.destination_location_id
     LEFT JOIN LATERAL (
       SELECT user_id
       FROM trip_participants
       WHERE trip_row_id = t.id AND is_owner = true
       ORDER BY joined_at, id
       LIMIT 1
     ) owner ON true
     LEFT JOIN users u ON u.id = owner.user_id
     WHERE t.trip_id = $1`,
    [tripId, overdueGraceHours, TRIP_STATUS.CREATED],
  );

  const row = result.rows[0];

  if (!row) {
    return undefined;
  }

  if (row.host_name === null) {
    throw new Error(`Trip ${tripId} has no owner`);
  }

  return { ...toTripWithLocation(row), hostName: row.host_name };
};

const findTripParticipantByTripRowIdAndUserId = async (
  tripRowId: string,
  userId: string,
) => {
  const db = getDb();
  const result = await db.query<TripParticipantRow>(
    `SELECT
       id, trip_row_id, user_id, is_owner, joined_at, source_location_id
     FROM trip_participants
     WHERE trip_row_id = $1 AND user_id = $2`,
    [tripRowId, userId],
  );

  return result.rows[0];
};

const findTripParticipantsByTripRowId = async (
  tripRowId: string,
): Promise<TripParticipantWithNameRow[]> => {
  const db = getDb();
  const text = `SELECT
                  tp.id, tp.trip_row_id, tp.user_id, tp.is_owner, tp.joined_at, tp.source_location_id, u.name
                  FROM trip_participants tp INNER JOIN users u ON tp.user_id = u.id
                  WHERE tp.trip_row_id = $1
                  ORDER BY tp.joined_at, tp.id ASC`;
  const values = [tripRowId];
  const result = await db.query<TripParticipantWithNameRow>(text, values);

  return result.rows;
};

const findTripParticipantsByTripRowIds = async (
  tripRowIds: string[],
): Promise<TripParticipantWithNameRow[]> => {
  const db = getDb();
  const text = `SELECT
                  tp.id, tp.trip_row_id, tp.user_id, tp.is_owner, tp.joined_at, tp.source_location_id, u.name
                  FROM trip_participants tp INNER JOIN users u ON tp.user_id = u.id
                  WHERE tp.trip_row_id = ANY($1::uuid[])
                  ORDER BY tp.joined_at, tp.id ASC`;
  const values = [tripRowIds];
  const result = await db.query<TripParticipantWithNameRow>(text, values);

  return result.rows;
};

// Trips the user participates in, not only the ones they created.
// view: undefined returns every trip. isOwner: null means any role.
// An overdue trip (see overdueCondition) counts as past.
const findTripsWithDestinationByUserId = async (
  userId: string,
  view: TripListView | undefined,
  isOwner: boolean | null,
  overdueGraceHours: number,
) => {
  const db = getDb();

  // View names below are SQL literals; they must match TRIP_LIST_VIEW.
  // Statuses are bound: $6 created, $7 active, $8 FINAL_TRIP_STATUSES.
  // Past: most recent first. Every other view: soonest arrival first.
  const text = `SELECT
                  t.id, t.trip_id, t.name, t.arrive_by, t.status, t.created_at, t.started_at, t.ended_at,
                  t.created_by, t.destination_location_id, l.id AS location_id, l.name AS location_name,
                  l.address AS location_address, l.latitude AS location_latitude, l.longitude AS location_longitude,
                  ${overdueCondition('$4', '$6')} AS is_overdue
                FROM trips t
                INNER JOIN locations l ON l.id = t.destination_location_id
                WHERE EXISTS (
                  SELECT 1 FROM trip_participants tp
                  WHERE tp.trip_row_id = t.id AND tp.user_id = $1
                    AND ($3::boolean IS NULL OR tp.is_owner = $3)
                )
                AND (
                  $2::text IS NULL
                  OR ($2 = 'active' AND t.status = $7)
                  OR ($2 = 'upcoming' AND t.status = $6 AND NOT ${overdueCondition('$4', '$6')})
                  OR ($2 = 'past' AND (
                       t.status = ANY($8::text[])
                       OR ${overdueCondition('$4', '$6')}
                     ))
                )
                ORDER BY
                  CASE WHEN $2 = 'past' THEN t.arrive_by END DESC,
                  t.arrive_by ASC,
                  t.id
                LIMIT $5`;
  const values = [
    userId,
    view ?? null,
    isOwner,
    overdueGraceHours,
    TRIP_LIST_LIMIT,
    TRIP_STATUS.CREATED,
    TRIP_STATUS.ACTIVE,
    FINAL_TRIP_STATUSES,
  ];

  const result = await db.query<TripWithDestinationAndOverdueRow>(text, values);

  return result.rows.map(toTripWithLocation);
};

export {
  insertLocation,
  insertTrip,
  insertTripParticipant,
  findTripWithDestinationByTripId,
  findTripWithDestinationAndHostByTripId,
  findTripParticipantByTripRowIdAndUserId,
  findTripParticipantsByTripRowId,
  findTripParticipantsByTripRowIds,
  findTripsWithDestinationByUserId,
};
