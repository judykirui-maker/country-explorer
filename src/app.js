import { startRouter } from "./router.js";
import { apiGet } from "./api.js";
import { showCountryDetails } from "./views/details.js";
import { displayCountries } from "./views/list.js";

// 1. Select HTML elements
const countriesContainer = document.getElementById("countryContainer");
const searchInput = document.getElementById("searchInput");
const regionFilter = document.getElementById("regionFilter");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

// 2. API details

const API_URL = "https://api.restcountries.com/countries/v5?limit=100&response_fields=names.common,codes.alpha_2,flag.url_png,region,capitals,population";
// 3. Store countries
let allCountries = [];
let countriesLoaded = false;
async function fetchCountries() {
    try {
        loading.textContent = "Loading countries...";
        error.textContent = "";

        // Load countries in batches of 100
        allCountries = [];

        for (let offset = 0; ; offset += 100) {
            const countries = await apiGet(
                `?limit=100&offset=${offset}&response_fields=names.common,codes.alpha_2,codes.alpha_3,flag.url_png,region,capitals,population`
            );

            allCountries = allCountries.concat(countries);

            if (countries.length < 100) {
                break;
            }
        }

        // Display all countries
       countriesLoaded = true;

        loading.textContent = "";

    } catch (err) {
        loading.textContent = "";
        error.textContent =
            "Oops! Unable to load countries. Please try again.";

        console.error("Error fetching countries:", err);
    }
}


// Filter countries by search term and region
function filterCountries() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedRegion = regionFilter.value;

    // Save search and region in the URL
    const params = new URLSearchParams();

    if (searchTerm) {
        params.set("q", searchTerm);
    }

    if (selectedRegion) {
        params.set("region", selectedRegion);
    }

    const queryString = params.toString();
    const newHash = queryString ? `#/?${queryString}` : "#/";

    if (window.location.hash !== newHash) {
        window.history.replaceState(null, "", newHash);
    }

    // Filter countries
    const filteredCountries = allCountries.filter(country => {
        const matchesSearch = country.names.common
            .toLowerCase()
            .includes(searchTerm);

        const matchesRegion =
            selectedRegion === "" || country.region === selectedRegion;

        return matchesSearch && matchesRegion;
    });

    displayCountries(
        filteredCountries,
        countriesContainer,
        searchInput,
        regionFilter,
        error
    );
}

// Search for a country
searchInput.addEventListener("input", filterCountries);

// Filter countries by region
regionFilter.addEventListener("change", filterCountries);
async function showCountryList() {
    if (!countriesLoaded) {
        await fetchCountries();
    }

    if (countriesLoaded) {
        filterCountries();
    }
}
async function handleRoute(route) {
    if (route.page === "list") {
        searchInput.value = route.query || "";
        regionFilter.value = route.region || "";

        showCountryList();

    } else if (route.page === "country") {
        if (!countriesLoaded) {
            await fetchCountries();
        }

        showCountryDetails(
            route.code,
            countriesContainer,
            loading,
            error,
            allCountries
        );

    } else {
        countriesContainer.innerHTML = `
            <h2>Page Not Found</h2>
            <a href="#/">Back to all countries</a>
        `;
    }
}
startRouter(handleRoute);
