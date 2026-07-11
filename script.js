const temp = document.getElementById('temp');
const cityName = document.getElementById('searchbar');
const displayLocation = document.getElementById('city');
const btn = document.getElementById('btn');
const feelsLike = document.getElementById('feelslike');
const body = document.getElementById('body');
const card = document.querySelector('.card');

// New feature elements
const wind = document.getElementById('wind');
const humidity = document.getElementById('humidity');
const pressure = document.getElementById('pressure');
const uvElement = document.getElementById('uv');
const iconElement = document.getElementById('weather-icon');

const apiKey = "067795871cc2b406df79f8c434fc8d4b";
const baseUrl = "https://api.openweathermap.org/data/2.5/weather";

cityName.addEventListener('keydown', (e) => {
    if (e.key === "Enter") {
        const city = cityName.value.trim();
        if (city) fetchWeather(city);
    }
});

btn.addEventListener('click', () => {
    const city = cityName.value.trim();
    if (city) fetchWeather(city);
});

async function fetchWeather(city) {
    try {
        // Fetch weather data
        const response = await fetch(`${baseUrl}?q=${city}&appid=${apiKey}&units=metric`);
        const data = await response.json();

        if (data.cod !== 200) {
            alert("City not found");
            return;
        }

        // Destructure core values
        displayLocation.textContent = `${data.name}, ${data.sys.country}`;
        temp.innerText = `${Math.round(data.main.temp)}°C`;
        feelsLike.innerText = `Feels like: ${Math.round(data.main.feels_like)}°C`;
        
        humidity.innerText = `${data.main.humidity}%`;
        wind.innerText = `${Math.round(data.wind.speed * 3.6)} km/h`; // Converted m/s to km/h
        pressure.innerText = `${data.main.pressure} hPa`;

        // Fetch UV index & AQI (Requires latitude and longitude)
        const { lat, lon } = data.coord;
        fetchUvIndex(lat, lon);

        // UI Day/Night Background and Icon handler
        const currentHour = new Date().getHours();
        const isDay = currentHour >= 6 && currentHour < 18; 
        const weather = data.weather[0].main.toLowerCase();

        updateTheme(weather, isDay);

    } catch (error) {
        console.error("Error fetching data:", error);
    }
}

async function fetchUvIndex(lat, lon) {
    try {
        // Using OneCall/Current Index API structure matching OpenWeather credentials
        const uvResponse = await fetch(`https://api.openweathermap.org/data/2.5/uvi?lat=${lat}&lon=${lon}&appid=${apiKey}`);
        const uvData = await uvResponse.json();
        if(uvData.value !== undefined) {
            uvElement.innerText = uvData.value;
        }
    } catch (err) {
        uvElement.innerText = "N/A";
    }
}

function updateTheme(weather, isDay) {
    let fileName = isDay ? 'clear_day.jpg' : 'clear_night.jpg';
    let iconName = 'sunny';

    if (weather === 'clear') {
        fileName = isDay ? 'clear_day.jpg' : 'clear_night.jpg';
        iconName = isDay ? 'sunny' : 'nightlight';
    } else if (weather === 'rain') {
        fileName = isDay ? 'rain_day.jpg' : 'rain_night.jpg';
        iconName = 'rainy';
    } else if (weather === 'clouds') {
        fileName = isDay ? 'cloudy_day.jpg' : 'cloudy_night.jpg';
        iconName = 'cloud';
    } else if (weather === 'snow') {
        fileName = isDay ? 'snow_day.jpg' : 'snow_night.jpg';
        iconName = 'ac_unit';
    } else if (weather === 'thunderstorm') {
        fileName = isDay ? 'thunderstorm_day.jpg' : 'thunderstorm_night.jpg';
        iconName = 'thunderstorm';
    } else if (weather === 'drizzle') {
        fileName = isDay ? 'drizzle_day.jpg' : 'drizzle_night.jpg';
        iconName = 'grain';
    }

    body.style.backgroundImage = `url('img/${fileName}')`;
    iconElement.innerText = iconName;

    // Fix UI text Contrast based on theme mode
    if (!isDay) {
        card.style.backgroundColor = `rgba(30, 30, 40, 0.65)`;
    } else {
        card.style.backgroundColor = `rgba(0, 0, 0, 0.5)`;
    }
}