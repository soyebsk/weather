
// OpenWeatherMap API Key
const API_KEY = "192d937ccfad4799916221757250803";

// Weather Icons
const iconMap = {
    Clear: "☀️",
    Clouds: "☁️",
    Rain: "🌧️",
    Drizzle: "🌦️",
    Thunderstorm: "⛈️",
    Snow: "❄️",
    Mist: "🌫️",
    Fog: "🌫️",
    Haze: "🌫️"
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

    const city = document.getElementById("location").value.trim();

    const error = document.getElementById("error");

    if (!city) {
        error.textContent = "Please enter a city name.";
        return;
    }

    if (API_KEY === "192d937ccfad4799916221757250803") {
        error.textContent = "Please add your OpenWeather API key.";
        return;
    }

    try {

        error.textContent = "Loading weather...";

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "City not found");
        }

        // Update City Name
        document.getElementById("city").textContent =
            data.name + ", " + data.sys.country;

        // Update Temperature
        document.getElementById("temperature").textContent =
            Math.round(data.main.temp) + "°C";

        // Update Weather Description
        document.getElementById("description").textContent =
            data.weather[0].description;

        // Update Weather Icon
        document.getElementById("icon").textContent =
            iconMap[data.weather[0].main] || "🌤️";

        // Update Humidity
        document.getElementById("humidity").textContent =
            data.main.humidity + "%";

        // Update Wind Speed (m/s to km/h)
        document.getElementById("wind").textContent =
            (data.wind.speed * 3.6).toFixed(1) + " km/h";

        // Update Feels Like Temperature
        document.getElementById("feels").textContent =
            Math.round(data.main.feels_like) + "°C";

        // Get 5-Day Forecast
        await getForecast(data.coord.lat, data.coord.lon);

        error.textContent = "";

    } catch (err) {

        error.textContent = err.message;

    }
}


// Get 5-Day Weather Forecast
async function getForecast(lat, lon) {

    const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Forecast unavailable");
    }

    const daily = {};

    // Select one forecast for each day at 12 PM
    data.list.forEach(item => {

        const date = item.dt_txt.split(" ")[0];

        if (!daily[date] && item.dt_txt.includes("12:00:00")) {
            daily[date] = item;
        }

    });

    const days = Object.values(daily).slice(0, 5);

    if (days.length === 0) {
        throw new Error("Forecast data unavailable.");
    }

    // Display Forecast
    document.getElementById("forecast").innerHTML =
        days.map(day => {

            const date = new Date(day.dt * 1000);

            return `
                <div class="day">

                    <p>
                        ${date.toLocaleDateString("en-US", {
                            weekday: "short"
                        })}
                    </p>

                    <div class="icon">
                        ${iconMap[day.weather[0].main] || "🌤️"}
                    </div>

                    <h3>
                        ${Math.round(day.main.temp)}°C
                    </h3>

                    <p>
                        ${day.weather[0].description}
                    </p>

                </div>
            `;

        }).join("");

}


// Search Weather When Pressing Enter
document.getElementById("location")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            getWeather();
        }

    });


// Load Default City
document.getElementById("location").value = "Kolkata";

getWeather();
