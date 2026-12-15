import { apiGet } from "../api.js";

// Display the details of one country
export async function showCountryDetails(code, container, loading, error) {

    // Clear the previous content
    container.innerHTML = "";
    error.textContent = "";

    // Show loading message
    loading.textContent = "Loading country details...";

    try {
        // Request the country using its 2-letter code
        const countries = await apiGet(
            `codes.alpha_2/${code.toUpperCase()}?response_fields=names,codes,flag,capitals,region,subregion,population,area,languages,currencies,borders,timezones`
        );

        // Check whether the country exists
        if (!countries || countries.length === 0) {
            throw new Error("Country not found");
        }

        const country = countries[0];

        // Display the country's information
        container.innerHTML = `
            <h2>${country.names.common}</h2>

            <img
                src="${country.flag?.url_svg || country.flag?.url_png || ""}"
                alt="${country.flag?.description || `Flag of ${country.names.common}`}"
                width="200"
            >

            <p>Official name: ${country.names.official}</p>
            <p>Capital: ${country.capitals?.[0]?.name || "N/A"}</p>
            <p>Region: ${country.region || "N/A"}</p>
            <p>Subregion: ${country.subregion || "N/A"}</p>
            <p>Population: ${country.population?.toLocaleString() || "N/A"}</p>
            <p>Area: ${country.area?.kilometers?.toLocaleString() || "N/A"} km²</p>
            <p>Languages: ${
             country.languages?.map(language => language.name).join(", ") || "N/A"
             }</p>
             <p>Currencies: ${
             country.currencies?.map(
             currency => `${currency.name} (${currency.symbol || "No symbol"})`
             ).join(", ") || "N/A"
             }</p>
             <p>Time zones: ${country.timezones?.join(", ") || "N/A"}</p>
            `;

    } catch (err) {
        error.textContent =
            err.message === "Country not found"
                ? "Country not found."
                : "Unable to load country details. Please check your internet connection.";

        console.error("Error fetching country details:", err);

    } finally {
        loading.textContent = "";
    }
}