const axios = require('axios');

const API_KEY = process.env.OPENWEATHER_API_KEY || 'b12b470b8df26142e8f6300ed015d0f3'; // Replace or set OPENWEATHER_API_KEY
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

async function getWeather(city) {
    try {
        const response = await axios.get(`${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`);
        const { main, weather } = response.data;
        const temperature = main.temp;
        const description = weather[0].description;

        return `Weather in ${city}: ${temperature}°C, ${description.charAt(0).toUpperCase() + description.slice(1)}`;
    } catch (error) {
        if (error.response && error.response.data && error.response.data.message) {
            return `Error: ${error.response.data.message}`;
        } else {
            return 'Error: Unable to fetch weather data. Please check your network connection.';
        }
    }
}

module.exports = getWeather;

// CLI invocation so `node index.js "London"` works:
if (require.main === module) {
    const city = process.argv.slice(2).join(' ');
    if (!city) {
        console.error('Usage: node index.js "City Name"');
        process.exit(1);
    }
    (async () => {
        const output = await getWeather(city);
        console.log(output);
    })();
}