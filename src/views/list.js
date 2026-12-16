// Display the list of countries
export function displayCountries(countries, container, searchInput, regionFilter, error) {

    // Clear the container
    container.innerHTML = "";

    // Check whether countries were found
    if (countries.length === 0) {
        error.textContent = "No countries found.";
        return;
    }

    error.textContent = "";

    // Loop through each country
    countries.forEach(country => {
        const card = document.createElement("a");
        card.classList.add("country-card");

        // Preserve search and region in the country link
        const params = new URLSearchParams();

        if (searchInput.value.trim()) {
            params.set("q", searchInput.value.trim());
        }

        if (regionFilter.value) {
            params.set("region", regionFilter.value);
        }

        const queryString = params.toString();

        card.href = `#/country/${country.codes.alpha_2.toLowerCase()}${queryString ? `?${queryString}` : ""}`;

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

        const name = document.createElement("h3");
        name.textContent = country.names.common;

        const capital = document.createElement("p");
        capital.textContent =
            `Capital: ${country.capitals?.[0]?.name || "N/A"}`;

        const region = document.createElement("p");
        region.textContent = `Region: ${country.region || "N/A"}`;

        const population = document.createElement("p");
        population.textContent =
            `Population: ${country.population?.toLocaleString() ?? "N/A"}`;

        card.appendChild(flag);
        card.appendChild(name);
        card.appendChild(capital);
        card.appendChild(region);
        card.appendChild(population);

        container.appendChild(card);
    });
}