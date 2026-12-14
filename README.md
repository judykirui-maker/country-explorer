# Country Explorer

Country Explorer is a web application that retrieves live country information from the REST Countries V5 API.

It allows users to explore countries and view their flags, names, capitals, regions, and populations.

Users can also search for countries by name and filter countries by region.

## How to Use the Website

1. Open the Country Explorer website in your browser.
2. Browse the country cards to view information about different countries.
3. Use the search box to find a country by typing its name.
4. Use the region dropdown to filter countries by region, such as Africa, Asia, Europe, or the Americas.
5. To view all countries again, clear the search box and select All Regions from the dropdown.

## Features

- Displays country flags and information.
- Searches for countries by name.
- Filters countries by region.
- Displays loading messages while retrieving information.
- Shows an error message if countries cannot be loaded.

## Technologies Used

- HTML – for the structure of the webpage.
- CSS – for styling and layout.
- JavaScript – for fetching and displaying country information.
- REST Countries V5 API – for retrieving country data.

## What I Learned

- How to fetch data from an API using JavaScript.
- How to use async/await and try/catch to handle API requests.
- How to work with JSON data.
- How to display information dynamically using DOM manipulation.
- How to search for countries and filter them by region.
- How to display loading messages and handle errors.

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