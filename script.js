
async function getWeather() {

    // Get location from input field
    const location = document.getElementById('location').value;

    // WeatherAPI Key
    const apiKey ='192d937ccfad4799916221757250803';
    // API URL
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`;

    try {

        // Fetch weather data
        const response = await fetch(url);

        const data = await response.json();

        // Check API response
        if (!response.ok) {
            throw new Error("Invalid location or API error");
        }

        // Display city name
        document.getElementById('city').innerText =
            data.location.name + ", " + data.location.country;

        // Display date and time
        document.getElementById('date').innerText =
            data.location.localtime;

        // Display temperature
        document.getElementById('temperature').innerText =
            data.current.temp_c + "°C";

        // Display weather condition
        document.getElementById('condition').innerText =
            data.current.condition.text;

        // Display weather icon
        document.getElementById('weatherIcon').src =
            "https:" + data.current.condition.icon;

        // Display feels-like temperature
        document.getElementById('feelsLike').innerText =
            data.current.feelslike_c + "°C";

        // Display humidity
        document.getElementById('humidity').innerText =
            data.current.humidity + "%";

        // Display wind speed
        document.getElementById('wind').innerText =
            data.current.wind_kph + " km/h";

        // Display cloud cover
        document.getElementById('cloud').innerText =
            data.current.cloud + "%";

        // Clear error message
        document.getElementById('message').innerText = "";

    }

    catch (error) {

        document.getElementById('message').innerText =
            "Invalid location or API error";

    }
}
