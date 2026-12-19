
// WeatherAPI Key
const apiKey = "192d937ccfad4799916221757250803";

// Weather Icons
const iconMap = {
    1000: "☀️",
    1003: "🌤️",
    1006: "☁️",
    1009: "☁️",
    1030: "🌫️",
    1063: "🌦️",
    1066: "❄️",
    1069: "🌨️",
    1072: "🌧️",
    1087: "⛈️",
    1114: "❄️",
    1117: "❄️",
    1135: "🌫️",
    1147: "🌫️",
    1150: "🌦️",
    1153: "🌦️",
    1168: "🌧️",
    1171: "🌧️",
    1180: "🌦️",
    1183: "🌧️",
    1186: "🌧️",
    1189: "🌧️",
    1192: "🌧️",
    1195: "🌧️",
    1198: "🌧️",
    1201: "🌧️",
    1204: "🌨️",
    1207: "🌨️",
    1210: "❄️",
    1213: "❄️",
    1216: "❄️",
    1219: "❄️",
    1222: "❄️",
    1225: "❄️",
    1237: "🌨️",
    1240: "🌦️",
    1243: "🌧️",
    1246: "🌧️",
    1249: "🌨️",
    1252: "🌨️",
    1255: "❄️",
    1258: "❄️",
    1261: "🌨️",
    1264: "🌨️",
    1273: "⛈️",
    1276: "⛈️",
    1279: "⛈️",
    1282: "⛈️"
};


// Display Current Date
document.getElementById("date").textContent =
    new Date().toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });


// Get Current Weather
async function getWeather() {

    const location = document.getElementById("location").value.trim();

    const error = document.getElementById("error");

    if (!location) {
        error.textContent = "Please enter a city name.";
        return;
    }

    if (apiKey === "192d937ccfad4799916221757250803") {
        error.textContent = "Please add your WeatherAPI key.";
        return;
    }

    try {

        error.textContent = "Loading weather...";

        // Current Weather API
        const response = await fetch(
            `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(location)}&aqi=yes`
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error?.message || "City not found");
        }

        // City Name
        document.getElementById("city").textContent =
            data.location.name + ", " + data.location.country;

        // Temperature
        document.getElementById("temperature").textContent =
            Math.round(data.current.temp_c) + "°C";

        // Weather Description
        document.getElementById("description").textContent =
            data.current.condition.text;

        // Weather Icon
        document.getElementById("icon").textContent =
            iconMap[data.current.condition.code] || "🌤️";

        // Humidity
        document.getElementById("humidity").textContent =
            data.current.humidity + "%";

        // Wind Speed
        document.getElementById("wind").textContent =
            data.current.wind_kph + " km/h";

        // Feels Like
        document.getElementById("feels").textContent =
            Math.round(data.current.feelslike_c) + "°C";

        // Get 5-Day Forecast
        await getForecast(location);

        error.textContent = "";

    } catch (err) {

        error.textContent = err.message;

    }
}


// Get 5-Day Weather Forecast
async function getForecast(location) {

    const response = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${encodeURIComponent(location)}&days=5&aqi=yes&alerts=no`
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error?.message || "Forecast unavailable");
    }

    // Get Forecast Days
    const days = data.forecast.forecastday;

    // Display Forecast
    document.getElementById("forecast").innerHTML =

        days.map(day => {

            const date = new Date(day.date + "T12:00:00");

            return `
                <div class="day">

                    <p>
                        ${date.toLocaleDateString("en-US", {
                            weekday: "short"
                        })}
                    </p>

                    <div class="icon">
                        ${iconMap[day.day.condition.code] || "🌤️"}
                    </div>

                    <h3>
                        ${Math.round(day.day.avgtemp_c)}°C
                    </h3>

                    <p>
                        ${day.day.condition.text}
                    </p>

                </div>
            `;

        }).join("");

}


// Search Weather Using Enter Key
document.getElementById("location")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            getWeather();
        }

    });


// Load Default City
document.getElementById("location").value = "Kolkata";

getWeather();
