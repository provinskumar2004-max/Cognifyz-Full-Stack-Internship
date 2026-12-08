const weatherForm = document.getElementById("weatherForm");
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const message = document.getElementById("message");
const weatherSection = document.getElementById("weatherSection");
const forecastContainer = document.getElementById("forecastContainer");

weatherForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const city = cityInput.value.trim();

    if (!city) {
        showMessage("Please enter a city name.", "danger");
        return;
    }

    searchBtn.disabled = true;
    searchBtn.textContent = "Loading...";

    message.textContent = "";
    weatherSection.classList.add("d-none");

    try {
        const response = await fetch(
            `/api/weather?city=${encodeURIComponent(city)}`
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.error || "Something went wrong.");
        }

        displayWeather(data);

    } catch (error) {
        showMessage(error.message, "danger");
    } finally {
        searchBtn.disabled = false;
        searchBtn.textContent = "Search";
    }
});

function showMessage(text, type) {
    message.textContent = text;
    message.className = `alert alert-${type} text-center`;
}

function displayWeather(data) {

    const current = data.current;
    const location = data.location;

    document.getElementById("cityName").textContent =
        `${location.name}, ${location.country}`;

    document.getElementById("weatherDescription").textContent =
        current.weather;

    document.getElementById("temperature").textContent =
        Math.round(current.temperature);

    document.getElementById("feelsLike").textContent =
        `${Math.round(current.feelsLike)}°C`;

    document.getElementById("humidity").textContent =
        `${current.humidity}%`;

    document.getElementById("windSpeed").textContent =
        `${current.windSpeed} km/h`;

    document.getElementById("precipitation").textContent =
        `${current.precipitation} mm`;

    displayForecast(data.forecast);

    weatherSection.classList.remove("d-none");

    message.textContent = "";
    message.className = "";
}

function displayForecast(forecast) {

    forecastContainer.innerHTML = "";

    forecast.forEach((day) => {

        const date = new Date(day.date + "T00:00:00");

        const dayName = date.toLocaleDateString("en-US", {
            weekday: "short"
        });

        const card = document.createElement("div");

        card.className = "col-lg-3 col-md-4 col-6 mb-3";

        const wrapper = document.createElement("div");
        wrapper.className = "forecast-card";

        const heading = document.createElement("h5");
        heading.textContent = dayName;

        const description = document.createElement("p");
        description.textContent = day.weather;

        const temperature = document.createElement("p");
        temperature.className = "forecast-temp";
        temperature.textContent =
            `${Math.round(day.maxTemp)}°C / ${Math.round(day.minTemp)}°C`;

        const rain = document.createElement("p");
        rain.textContent = `Rain: ${day.rainChance}%`;

        wrapper.append(heading, description, temperature, rain);
        card.appendChild(wrapper);

        forecastContainer.appendChild(card);
    });
}