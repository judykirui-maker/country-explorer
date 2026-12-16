# Country Explorer

Country Explorer is a web application that retrieves live country information from the REST Countries V5 API.

It allows users to explore countries, view detailed country information, search by country name, and filter countries by region.

Users can also open individual country pages, explore neighbouring countries through border links, and navigate between pages using browser Back and Forward buttons.

## How to Use the Website

1. Open the Country Explorer website in your browser.
2. Browse the country cards to view country information.
3. Use the search box to find a country by typing its name.
4. Use the region dropdown to filter countries by region, such as Africa, Asia, Europe, or the Americas.
5. Click a country card to view more detailed information.
6. Explore neighbouring countries using the border country links.
7. Use the Back to all countries link to return to the country list.

## Features

- Displays country flags, names, capitals, regions, and populations.
- Searches for countries by name.
- Filters countries by region.
- Displays detailed information about individual countries.
- Shows languages, currencies, time zones, and border countries.
- Allows navigation between neighbouring countries.
- Preserves search and region filters in the URL.
- Supports browser Back and Forward navigation.
- Handles invalid country and page routes.
- Displays loading messages and friendly error messages.

## Technologies Used

- HTML – for the structure of the webpage.
- CSS – for styling and layout.
- JavaScript (ES Modules) – for application logic and dynamic content.
- REST Countries V5 API – for retrieving country data.
- Git and GitHub – for version control and project hosting.

## Project Structure

- `index.html` – main HTML page.
- `styles.css` – application styling.
- `src/app.js` – main application logic.
- `src/api.js` – handles API requests.
- `src/router.js` – handles page navigation and URL routes.
- `src/views/list.js` – displays the country list.
- `src/views/details.js` – displays individual country details.
- `src/config.js` – stores the API configuration.
- `src/config.example.js` – example API configuration.
- `screenshots/` – contains the project screenshot.

## What I Learned

- How to fetch data from an API using JavaScript.
- How to use async/await and try/catch to handle API requests.
- How to work with JSON data.
- How to display information dynamically using DOM manipulation.
- How to organise JavaScript code using ES modules.
- How to implement hash-based routing.
- How to use URL parameters to preserve search and filter selections.
- How to handle browser Back and Forward navigation.
- How to display detailed country information and navigate between bordering countries.
- How to handle loading states, errors, and invalid routes.

## Setup Instructions

1. Clone or download this repository from GitHub.
2. Open the project folder in Visual Studio Code.
3. Inside the `src` folder, make a copy of `config.example.js`.
4. Rename the copied file to `config.js`.
5. Open `config.js` and replace the placeholder with your own REST Countries API key.
6. Make sure your API key settings allow the hostname `127.0.0.1` when running the project locally.
7. Save the file.

**Important:** Do not upload or share your `config.js` file. It contains your API key and is excluded from Git using `.gitignore`.

## How to Run the Project

1. Open the project folder in Visual Studio Code.
2. Open `index.html` using the Live Server extension.
3. The Country Explorer page will open in your browser.

## Screenshot

![Country Explorer Screenshot](./screenshots/country-explorer.png)
