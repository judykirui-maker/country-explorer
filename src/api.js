// Send a request to the REST Countries API
export async function apiGet(path) {
    const response = await fetch(
       `https://api.restcountries.com/countries/v5${path.startsWith("?") ? path : `/${path}`}`,
        {
            headers: {
                Authorization: `Bearer ${API_KEY}`
            }
        }
    );

    // Check if the request was successful
    if (!response.ok) {
        throw new Error("Failed to fetch country data");
    }

    // Convert the response into JSON
    const result = await response.json();

    // Return the country data
    return result.data.objects;
}