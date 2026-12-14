// Read the current route from the URL
export function getRoute() {
    const hash = window.location.hash || "#/";
    const path = hash.slice(1).split("?")[0];

    // Display the country list
    if (path === "/") {
        return { page: "list" };
    }

    // Display an individual country
    const countryMatch = path.match(/^\/country\/([a-z]{2})$/i);

    if (countryMatch) {
        return {
            page: "country",
            code: countryMatch[1].toLowerCase()
        };
    }

    // Display Page Not Found
    return { page: "not-found" };
}

// Start listening for route changes
export function startRouter(onRouteChange) {
    function handleRouteChange() {
        const route = getRoute();
        onRouteChange(route);
    }

    window.addEventListener("hashchange", handleRouteChange);

    // Check the route when the application starts
    handleRouteChange();
}