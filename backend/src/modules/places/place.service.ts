import {
  LOCATION_ADDRESS_MAX_LENGTH,
  LOCATION_NAME_MAX_LENGTH,
} from '#constants/location.constants.js';
import { NotFoundError } from '#errors/app-error.js';
import { googleGeocodingClient } from '#integrations/google/geocoding/google-geocoding.client.js';
import { googlePlacesClient } from '#integrations/google/places/google-places.client.js';
import type { LatLngLiteral } from '#types/location.types.js';
import type { PublicLocation } from '#types/public-location.js';
import { clampText } from '#utils/clamp-text.js';

import { CURRENT_LOCATION_NAME } from './place.constants.js';

// Google's labels have no length limit. Clamp them to the same limits as saved
// locations, so a place reads the same here as it does on a trip.
//
// Nothing in the app calls getPlaceLocation or reversePlaceLocation yet. They are
// kept for Start Journey (TT-29), where a participant picks a starting point.

const getSearchPlaceSuggestions = (
  searchText: string,
  origin: LatLngLiteral,
) => {
  return googlePlacesClient.getAutocompleteSuggestions(searchText, origin);
};

const getPlaceLocation = async (placeId: string): Promise<PublicLocation> => {
  const placeDetails = await googlePlacesClient.getPlaceDetails(placeId);

  if (!placeDetails) {
    throw new NotFoundError('Place not found.');
  }

  return {
    name: clampText(placeDetails.name, LOCATION_NAME_MAX_LENGTH),
    address: clampText(placeDetails.address, LOCATION_ADDRESS_MAX_LENGTH),
    lat: placeDetails.lat,
    lng: placeDetails.lng,
  };
};

// Google only supplies the label. The coordinates stay exactly as received, so
// a GPS point is never snapped to the nearest place.
const reversePlaceLocation = async (
  point: LatLngLiteral,
): Promise<PublicLocation> => {
  const result = await googleGeocodingClient.reverseGeocode(point);

  return {
    name: clampText(
      result?.name ?? CURRENT_LOCATION_NAME,
      LOCATION_NAME_MAX_LENGTH,
    ),
    address: clampText(result?.address ?? '', LOCATION_ADDRESS_MAX_LENGTH),
    lat: point.lat,
    lng: point.lng,
  };
};

export { getSearchPlaceSuggestions, getPlaceLocation, reversePlaceLocation };
