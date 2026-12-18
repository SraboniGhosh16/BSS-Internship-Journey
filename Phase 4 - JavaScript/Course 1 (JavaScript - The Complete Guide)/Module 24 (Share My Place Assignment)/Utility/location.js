const GOOGLE_API_KEY = 'AIzaSyBMZMRq9wMYe4dIuv7ciK-zvdAAlG_zDa0';


export async function getAddressFromCoords(coords) {
    const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${coords.lat}&lon=${coords.lng}`);

    if (!response.ok) {
        throw new Error('Failed to Fetch Address. PLEASE Try Again!');
    }

    const data = await response.json();

    if (data.error_message) {
        throw new Error(data.error_message);
    }

    // const address = data.results[0].formatted_address;
    const address = data.display_name;

    return address;
}


export async function getCoordFromAddress(address) {
    const urlAddress = encodeURI(address);

    // const response = await fetch(`https://maps.googleapis.com/maps/api/geocode/xml?address=${urlAddress}&key=${GOOGLE_API_KEY}`);
    const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${urlAddress}`);

    if (!response.ok) {
        throw new Error('Failed to Fetch Coordinates. PLEASE Try Again!');
    }
    // const data = await response.json();
    const data = await response.json();
    
    console.log(data);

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