const btn = document.getElementById('get-weather-btn');
const weatherBox = document.getElementById('weather-info');
const cityInput = document.getElementById('city-input');

btn.addEventListener("click", getWeather);

async function getWeather() {
    const city = cityInput.value.trim();

    if (!city) {
        weatherBox.innerHTML = '<p style="color: red; font-weight: bold;">Please enter a city name</p>';
        return;
    }

    // Fixed: Added backticks around the URL
    const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
    const geoData = await geoResponse.json();
    
    if (!geoData.results) {
        weatherBox.innerHTML = "<p>City not found.</p>";
        return;
    }

    const { latitude, longitude } = geoData.results[0];

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&timezone=auto`;

    const weatherResponse = await fetch(url);
    if (!weatherResponse.ok) {
        weatherBox.innerHTML = '<p>Failed to fetch weather data.</p>';
        return;
    }

    const weatherData = await weatherResponse.json();
    if (!weatherData.current_weather) {
        weatherBox.innerHTML = '<p>No current weather data available.</p>';
        return;
    }

    const temp = weatherData.current_weather.temperature;
    const wind = weatherData.current_weather.windspeed;
    const code = weatherData.current_weather.weathercode;

    weatherBox.innerHTML = `
        <div style="text-align: center;">
            <h2>${city}</h2>
            <p><strong>🌡 Temperature:</strong> ${temp}°C</p>
            <p><strong>🌤 Weather:</strong> ${getWeatherDescription(code)}</p>
            <p><strong>💨 Wind:</strong> ${wind} km/h</p>
        </div>
    `;
}

function getWeatherDescription(code) {
    if (code === 0) return "☀️ Clear Sky";
    if (code <= 3) return "⛅️ Partly Cloudy";
    if (code <= 48) return "🌫 Fog";
    if (code <= 67) return "🌧 Rain";
    if (code <= 77) return "❄️ Snow";
    if (code <= 99) return "⛈ Thunderstorm";
    return "Unknown";
}