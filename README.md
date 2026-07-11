# Weather App

Live demo: https://atif360x.github.io/Weather_app/

A simple, responsive weather web app that shows current weather details for any city using the OpenWeatherMap API. It provides temperature, “feels like”, humidity, wind speed, pressure, UV index, and a dynamic background + icon that change by weather type and day/night.

## Features
- Search a city (press Enter or click the search button).
- Displays city name and country.
- Current temperature in °C (metric units).
- "Feels like" temperature.
- Humidity (%).
- Wind speed (converted from m/s to km/h).
- Atmospheric pressure (hPa).
- UV index (fetched from OpenWeatherMap UV endpoint).
- Dynamic background images for different weather conditions and day/night.
- Material Symbols weather icons that reflect the current conditions.
- Simple error handling for unknown cities (alert message).
- Responsive layout suitable for desktop and mobile.
- Works as a static site and can be deployed to GitHub Pages (demo link above).

## How it works (implementation notes)
- index.html: UI with search bar, result card, and placeholders for all data points.
- script.js:
  - Calls OpenWeatherMap `weather` endpoint to get current weather and coordinates.
  - Reads `data.main`, `data.weather`, `data.wind` and `data.coord` for display and further requests.
  - Calls the OpenWeatherMap UV endpoint (`/uvi?lat={lat}&lon={lon}`) to get the UV index.
  - Converts wind speed from m/s to km/h (multiplies by 3.6).
  - Chooses the background image and icon based on `weather` and local time (day/night).
- style.css: Responsive and modern card-based layout with background images loaded from the `img/` directory.

## Files of interest
- index.html — main UI.
- script.js — app logic and API calls.
- style.css — styles and responsive layout.
- img/ — background images referenced by script.js (e.g., `clear_day.jpg`, `rain_night.jpg`, etc.).

## Deployment
- This is a static site — you can deploy it to GitHub Pages, Netlify, Vercel, or any static host.
- The demo is available at: https://atif360x.github.io/Weather_app/

## Credits
- Data: OpenWeatherMap (https://openweathermap.org/)
- Icons: Google Material Symbols (used in index.html)
- Background images: included in `img/` folder (author: repository owner)
