import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "f06a0fe1d2bd6920c92338c9704a9b38";

  const getWeather = async () => {
    if (!city.trim()) return;

    try {
      setError("");

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );

      const data = await response.json();

      console.log(data);

      if (!response.ok) {
        throw new Error(data.message);
      }

      setWeather(data);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>🌤 Weather App</h1>

        <div className="search">
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                getWeather();
              }
            }}
          />

          <button onClick={getWeather}>Search</button>
        </div>

        {error && <p className="error">{error}</p>}

        {weather && (
          <div className="weather">
            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="weather icon"
            />

            <h2>{weather.name}</h2>

            <h1>{Math.round(weather.main.temp)}°C</h1>

            <p>{weather.weather[0].description}</p>

            <div className="details">
              <div>
                <h3>Humidity</h3>
                <p>{weather.main.humidity}%</p>
              </div>

              <div>
                <h3>Wind</h3>
                <p>{weather.wind.speed} m/s</p>
              </div>

              <div>
                <h3>Pressure</h3>
                <p>{weather.main.pressure} hPa</p>
              </div>

              <div>
                <h3>Feels Like</h3>
                <p>{weather.main.feels_like}°C</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;