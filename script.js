const temp = document.getElementById('temp');
const cityName = document.getElementById('searchbar');
const displayLocation = document.getElementById('city');
const btn = document.getElementById('btn');
const feelsLike = document.getElementById('feelslike');
const apiKey = "067795871cc2b406df79f8c434fc8d4b";
const body = document.getElementById('body');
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
        const response = await fetch(`${baseUrl}?q=${city}&appid=${apiKey}&units=metric`);
        const data = await response.json();

        if (data.cod !== 200) {
            alert("City not found");
            return;
        }
        displayLocation.textContent = `${data.name}, ${data.sys.country}`;
        temp.innerText = `${Math.round(data.main.temp)}°C`;
        feelsLike.innerText = `feels like ${Math.round(data.main.feels_like)}°C`;
        

        // Get current hour (0-23)
const currentHour = new Date().getHours();
const isDay = currentHour >= 6 && currentHour < 18; 

const weather = data.weather[0].main.toLowerCase();

let fileName = isDay ? 'clear_day.jpg' : 'clear_night.jpg';

if (weather === 'clear') {
    fileName = isDay ? 'clear_day.jpg' : 'clear_night.jpg';
} else if (weather === 'rain') {
    fileName = isDay ? 'rain_day.jpg' : 'rain_night.jpg';
} else if (weather === 'clouds') {
    fileName = isDay ? 'cloudy_day.jpg' : 'cloudy_day.jpg';
} else if (weather === 'snow') {
    fileName = isDay ? 'snow_day.jpg' : 'snow_night.jpg';
} else if (weather === 'thunderstorm') {
    fileName = isDay ? 'thunderstorm_day.jpg' : 'thunderstorm_night.jpg';
} else if (weather === 'drizzle') {
    fileName = isDay ? 'drizzle_day.jpg' : 'drizzle_night.jpg'; 
}

  body.style.backgroundImage = `url('img/${fileName}')`;


if (!isDay) {
    card.style.backgroundColor = `rgba(240, 240, 240, 0.3)`;
} else {
   card.style.backgroundColor = `rgba(0, 0, 0, 0.6)`;
}
      
    } catch (error) {
        console.error("Error fetching data:", error);
    }
}