require("dotenv").config();

const express = require("express");
const axios = require("axios");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3007;

// Middleware
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'", "https://cdn.jsdelivr.net"],
            styleSrc: ["'self'", "'unsafe-inline'", "https://cdn.jsdelivr.net"],
            fontSrc: ["'self'", "https://cdn.jsdelivr.net", "data:"],
            imgSrc: ["'self'", "data:"]
        }
    }
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Rate Limiting
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 30,
    message: {
        error: "Too many requests. Please try again later."
    },
    standardHeaders: true,
    legacyHeaders: false
});

// Weather Code Mapping
function getWeatherDescription(code) {
    const weatherCodes = {
        0: "Clear Sky",
        1: "Mainly Clear",
        2: "Partly Cloudy",
        3: "Overcast",
        45: "Fog",
        48: "Depositing Rime Fog",
        51: "Light Drizzle",
        53: "Moderate Drizzle",
        55: "Dense Drizzle",
        61: "Slight Rain",
        63: "Moderate Rain",
        65: "Heavy Rain",
        71: "Slight Snow",
        73: "Moderate Snow",
        75: "Heavy Snow",
        80: "Rain Showers",
        81: "Moderate Rain Showers",
        82: "Heavy Rain Showers",
        95: "Thunderstorm"
    };

    return weatherCodes[code] || "Unknown Weather";
}

// Home Page
app.get("/", (req, res) => {
    res.render("index");
});

// Weather API
app.get("/api/weather", apiLimiter, async (req, res) => {
    try {
        const city = String(req.query.city || "").trim();

        if (!city || city.length > 80) {
            return res.status(400).json({
                success: false,
                error: "Please enter a valid city name."
            });
        }

        // Geocoding API
        const geoResponse = await axios.get(
            "https://geocoding-api.open-meteo.com/v1/search",
            {
                params: {
                    name: city,
                    count: 1,
                    language: "en",
                    format: "json"
                },
                timeout: 10000
            }
        );

        const location = geoResponse.data.results?.[0];

        if (!location) {
            return res.status(404).json({
                success: false,
                error: "City not found. Please try another city."
            });
        }

        // Weather Forecast API
        const weatherResponse = await axios.get(
            "https://api.open-meteo.com/v1/forecast",
            {
                params: {
                    latitude: location.latitude,
                    longitude: location.longitude,
                    current: [
                        "temperature_2m",
                        "relative_humidity_2m",
                        "apparent_temperature",
                        "is_day",
                        "precipitation",
                        "weather_code",
                        "wind_speed_10m"
                    ].join(","),
                    daily: [
                        "weather_code",
                        "temperature_2m_max",
                        "temperature_2m_min",
                        "precipitation_probability_max"
                    ].join(","),
                    timezone: "auto",
                    forecast_days: 7
                },
                timeout: 15000
            }
        );

        const data = weatherResponse.data;

        res.json({
            success: true,
            location: {
                name: location.name,
                country: location.country || "",
                latitude: location.latitude,
                longitude: location.longitude
            },
            current: {
                temperature: data.current.temperature_2m,
                feelsLike: data.current.apparent_temperature,
                humidity: data.current.relative_humidity_2m,
                windSpeed: data.current.wind_speed_10m,
                precipitation: data.current.precipitation,
                weather: getWeatherDescription(data.current.weather_code)
            },
            forecast: data.daily.time.map((date, index) => ({
                date,
                weather: getWeatherDescription(
                    data.daily.weather_code[index]
                ),
                maxTemp: data.daily.temperature_2m_max[index],
                minTemp: data.daily.temperature_2m_min[index],
                rainChance:
                    data.daily.precipitation_probability_max[index] ?? 0
            }))
        });

    } catch (error) {
        console.error("Weather API Error:", error.message);

        res.status(500).json({
            success: false,
            error: "Unable to fetch weather data. Please try again."
        });
    }
});

// 404 Handler
app.use((req, res) => {
    res.status(404).send("404 - Page Not Found");
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send("Internal Server Error");
});

// Start Server
app.listen(PORT, () => {
    console.log(`WeatherPro server running at http://localhost:${PORT}`);
});