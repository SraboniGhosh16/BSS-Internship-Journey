export async function getAddressFromCoords(coords) {
  const response = await fetch(
    `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${coords.lat}&lon=${coords.lng}`
  );
  if (!response.ok) {
    throw new Error('Failed to fetch address. Please try again!');
  }
  const data = await response.json();

  if (data.error_message) {
    throw new Error(data.error_message);
  }

  // let address = 'UNKNOWN';
  // if (data.results.length > 0) {
  //   address = data.results[0].formatted_address;
  // }
  const address = data.display_name;

  return address;
}

export async function getCoordsFromAddress(address) {
  const urlAddress = encodeURI(address);
  const response = await fetch(
    `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${urlAddress}`
  );
  if (!response.ok) {
    throw new Error('Failed to fetch coordinates. Please try again!');
  }
  const data = await response.json();
  if (data.error_message) {
    throw new Error(data.error_message);
  }

  // const coordinates = data.results[0].geometry.location;
  const coordinates = {
        lat: Number(data[0].lat),
        lng: Number(data[0].lon)
    };

  return coordinates;
}
