export async function fetchAvailablePlaces() {
  const response = await fetch("http://localhost:3000/places");
  const resData = await response.json();

  if (!response.ok) {
    throw new Error("Failed to fetch Avaliable Places...");
  }

  return resData.places;
}

export async function PostUserPlaces(place) {
  const response = await fetch("http://localhost:3000/user-places", {
    method: "PUT",
    body: JSON.stringify({ place }),
    headers: {
      "content-type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Error in posting data...");
  }

  return response.message;
}

export async function DeleteUserPlaces(place) {
  const response = await fetch("http://localhost:3000/user-places/delete", {
    method: "PUT",
    body: JSON.stringify({ place }),
    headers: {
      "content-type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Error in posting data...");
  }

  return response.message;
}

export async function fetchUserPlaces() {
  const response = await fetch("http://localhost:3000/user-places");
  const resData = await response.json();

  if (!response.ok) {
    throw new Error("Failed to fetch User Places...");
  }

  return resData.places;
}
