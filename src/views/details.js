import { apiGet } from "../api.js";

// Display the details of one country
 export async function showCountryDetails(code, container, loading, error, allCountries) {
const currentParams = new URLSearchParams(
        window.location.hash.split("?")[1] || ""
    );

    const backLink = currentParams.toString()
        ? `#/?${currentParams.toString()}`
        : "#/";

    // Clear the previous content
    container.innerHTML = "";
    error.textContent = "";

    // Show loading message
    loading.textContent = "Loading country details...";

    try {
        // Request the country using its 2-letter code
        const countries = await apiGet(
            `codes.alpha_2/${code.toUpperCase()}?response_fields=names,codes,flag,capitals,region,sub-region,population,area,languages,currencies,borders,timezones`
        );

        // Check whether the country exists
        if (!countries || countries.length === 0) {
            throw new Error("Country not found");
        }

        const country = countries[0];
        // Find the names of countries sharing a border
const borderingCountries = country.borders?.map(borderCode => {
    const borderCountry = allCountries.find(
        item => item.codes.alpha_3 === borderCode
    );

    if (!borderCountry) {
        return "";
    }

    return `
        <a href="#/country/${borderCountry.codes.alpha_2.toLowerCase()}">
            ${borderCountry.names.common}
        </a>
         `;
}).filter(Boolean).join(", ");


        // Display the country's information
container.innerHTML = `
    <div class="country-details">

        <div class="details-header">
            <img
                class="details-flag"
                src="${country.flag?.url_svg || country.flag?.url_png || ""}"
                alt="${country.flag?.description || `Flag of ${country.names.common}`}"
            >

            <h2>${country.names.common}</h2>
            <p class="official-name">${country.names.official}</p>
        </div>

        <div class="details-grid">

            <div class="detail-item">
                <h3>Capital</h3>
                <p>${country.capitals?.[0]?.name || "N/A"}</p>
            </div>

            <div class="detail-item">
                <h3>Region</h3>
                <p>${country.region || "N/A"}</p>
            </div>

            <div class="detail-item">
                <h3>Sub-region</h3>
                <p>${country.subregion || "N/A"}</p>
            </div>

            <div class="detail-item">
                <h3>Population</h3>
                <p>${country.population?.toLocaleString() || "N/A"}</p>
            </div>

            <div class="detail-item">
                <h3>Area</h3>
                <p>${country.area?.kilometers?.toLocaleString() || "N/A"} km²</p>
            </div>

            <div class="detail-item">
                <h3>Time zones</h3>
                <p>${country.timezones?.join(", ") || "N/A"}</p>
            </div>

        </div>

        <div class="additional-details">
            <div class="detail-item">
                <h3>Languages</h3>
                <p>${country.languages?.map(language => language.name).join(", ") || "N/A"}</p>
            </div>

            <div class="detail-item">
                <h3>Currencies</h3>
                <p>${country.currencies?.map(
                    currency => `${currency.name} (${currency.symbol || "No symbol"})`
                ).join(", ") || "N/A"}</p>
            </div>

            <div class="detail-item">
                <h3>Border countries</h3>
                <p>${borderingCountries || "No bordering countries"}</p>
            </div>
        </div>

       <a class="back-button" href="${backLink}">← Back to all countries</a>

    </div>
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