
import { useState } from "react";
import axios from "axios";
import "./Weather.css";

const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;

function Weather() {
    const [weather, setWeather] = useState(null);
    const [error, setError] = useState("");
    const [city, setCity] = useState("");
    const [loading, setLoading] = useState(false);

    const fetchWeather = async () => {
        if (!city.trim()) {
            setError("Please enter a city name.");
            setWeather(null);
            return;
        }

        const API_URL = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city.trim())}&appid=${API_KEY}&units=metric`;

        setLoading(true);
        setError("");

        try {
            const response = await axios.get(API_URL);

            if (
                response.data.name.toLowerCase() !==
                city.trim().toLowerCase()
            ) {
                setError("Please enter a valid city name.");
                setWeather(null);
                return;
            }

            setWeather(response.data);

        } catch (error) {
            setError("City not found. Please enter a valid city name.");
            setWeather(null);

        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="weather-container">

            {/* Header */}

            <header className="weather-header">
                <div className="header-icon">☀️</div>
                <h1>Weather Report</h1>
                <p>Your daily weather companion</p>
            </header>

            {/* Search */}

            <section className="search-section">
                <input
                    type="text"
                    placeholder="Search for a city..."
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            fetchWeather();
                        }
                    }}
                />

                <button onClick={fetchWeather} disabled={loading}>
                    {loading ? "Searching..." : "Search"}
                </button>
            </section>

            {/* Loading and Error */}

            {loading && (
                <p className="loading-message">
                    Fetching weather information...
                </p>
            )}

            {error && (
                <p className="error-message">
                    {error}
                </p>
            )}

            {/* Weather Information */}

            {weather ? (
                <section className="weather-details">

                    <div className="weather-main">
                        <h2>
                            {weather.name}, {weather.sys.country}
                        </h2>

                        <img
                            className="weather-icon"
                            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
                            alt={weather.weather[0].description}
                        />

                        <p className="temperature">
                            {Math.round(weather.main.temp)}°
                            <span>C</span>
                        </p>

                        <p className="weather-description">
                            {weather.weather[0].description}
                        </p>

                        <p className="feels-summary">
                            Feels like {Math.round(weather.main.feels_like)}°C
                        </p>
                    </div>

                    {/* Weather Information Cards */}

                    <div className="weather-info-grid">

                        <div className="info-card">
                            <div className="info-icon">🌡️</div>
                            <p className="info-label">Feels Like</p>
                            <h3>{Math.round(weather.main.feels_like)}°C</h3>
                        </div>

                        <div className="info-card">
                            <div className="info-icon">💧</div>
                            <p className="info-label">Humidity</p>
                            <h3>{weather.main.humidity}%</h3>
                        </div>

                        <div className="info-card">
                            <div className="info-icon">💨</div>
                            <p className="info-label">Wind Speed</p>
                            <h3>{weather.wind.speed} m/s</h3>
                        </div>

                    </div>

                </section>
            ) : (
                !loading && !error && (
                    <section className="welcome-section">
                        <div className="welcome-icon">🌤️</div>
                        <h2>Discover Your Weather</h2>
                        <p>
                            Enter a city name above to explore
                            its current weather conditions.
                        </p>
                    </section>
                )
            )}

            <footer className="weather-footer">
                Powered by OpenWeatherMap
            </footer>

        </main>
    );
}

export default Weather;
