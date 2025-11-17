import { useEffect, useState } from "react";
import Places from "./Places.jsx";
import { fetchAvailablePlaces } from "../https.js";
import Error from "./Error.jsx";
import { sortPlacesByDistance } from "../loc.js";

export default function AvailablePlaces({ onSelectPlace }) {
  const [availablePlaces, SetAvailablePlaces] = useState([]);
  const [error, SetError] = useState();
  const [isLoading, SetIsLoading] = useState(false);

  useEffect(() => {
    async function fetchPlaces() {
      try {
        SetIsLoading(true);
        const places = await fetchAvailablePlaces();

        navigator.geolocation.getCurrentPosition((position) => {
          const sortedPlaces = sortPlacesByDistance(
            places,
            position.coords.latitude,
            position.coords.longitude
          );
          SetIsLoading(false);
          SetAvailablePlaces(sortedPlaces);
        });
      } catch (error) {
        SetError(error.message);
      }
      SetIsLoading(false);
    }
    fetchPlaces();
  }, []);

  if (error) {
    return <Error title="Something goes wrong" message={error} />;
  }
  return (
    <>
      <Places
        title="Available Places"
        places={availablePlaces}
        isLoading={isLoading}
        LoadingText="fetching available Places..."
        fallbackText="No places available."
        onSelectPlace={onSelectPlace}
      />
    </>
  );
}
