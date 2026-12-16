import { startRouter } from "./router.js";
import { apiGet } from "./api.js";
import { showCountryDetails } from "./views/details.js";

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
        displayCountries(allCountries);
        countriesLoaded = true;

        loading.textContent = "";

    } catch (err) {
        loading.textContent = "";
        error.textContent =
            "Oops! Unable to load countries. Please try again.";

        console.error("Error fetching countries:", err);
    }
}
function displayCountries(countries) {

    // Clear the container
    countriesContainer.innerHTML = "";

    // Check if countries were found
    if (countries.length === 0) {
        error.textContent = "No countries found.";
        return;
    }

    error.textContent = "";

    // Loop through each country
    countries.forEach(country => {

        // Create a card
       const card = document.createElement("a");
card.classList.add("country-card");
card.href = `#/country/${country.codes.alpha_2.toLowerCase()}`;

        // Display flag

       let flag;

if (country.flag?.url_png) {
    flag = document.createElement("img");
    flag.src = country.flag.url_png;
    flag.alt = `Flag of ${country.names.common}`;
} else {
    flag = document.createElement("div");
    flag.classList.add("flag-placeholder");
    flag.textContent = "Flag not available";
}

        // Display country name
        const name = document.createElement("h3");
        name.textContent = country.names.common;

        // Display capital
        const capital = document.createElement("p");
        capital.textContent =
            `Capital: ${country.capitals?.[0]?.name || "N/A"}`;

        // Display region
        const region = document.createElement("p");
        region.textContent = `Region: ${country.region || "N/A"}`;

        // Display population
        const population = document.createElement("p");
        population.textContent =
            `Population: ${country.population?.toLocaleString() ?? "N/A"}`;

        // Add everything to the card
        card.appendChild(flag);
        card.appendChild(name);
        card.appendChild(capital);
        card.appendChild(region);
        card.appendChild(population);

        // Add card to the page
        countriesContainer.appendChild(card);
    });
}

// Filter countries by search term and region
function filterCountries() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedRegion = regionFilter.value;

    const filteredCountries = allCountries.filter(country => {
        const matchesSearch = country.names.common
            .toLowerCase()
            .includes(searchTerm);

        const matchesRegion =
            selectedRegion === "" || country.region === selectedRegion;

        return matchesSearch && matchesRegion;
    });

    displayCountries(filteredCountries);
}

// Search for a country
searchInput.addEventListener("input", filterCountries);

// Filter countries by region
regionFilter.addEventListener("change", filterCountries);
function showCountryList() {
    if (!countriesLoaded) {
        fetchCountries();
    } else {
        filterCountries();
    }
}
async function handleRoute(route) {
    if (route.page === "list") {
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
