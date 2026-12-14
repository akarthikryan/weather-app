
import { useState } from "react";
import { CloudSun, MapPin } from "lucide-react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  const getWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name.");
      return;
    }

    if (!API_KEY) {
      setError("Weather API key is missing.");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city.trim())}&appid=${API_KEY}&units=metric`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to fetch weather data."
        );
      }

      setWeather(data);
    } catch (err) {
      setError(
        err.message === "city not found"
          ? "City not found. Please enter a valid city."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br
      from-indigo-950 via-blue-900 to-sky-700
      text-white px-5 py-12">

      <div className="max-w-4xl mx-auto">

        <div className="text-center mb-10">

          <div className="flex justify-center items-center gap-3 mb-4">
            <CloudSun size={42} />
            <h1 className="text-4xl font-bold">
              Weather App
            </h1>
          </div>

          <p className="text-white/70">
            Check real-time weather information
            around the world.
          </p>

        </div>

        <SearchBar
          city={city}
          setCity={setCity}
          onSearch={getWeather}
          loading={loading}
        />

        {loading && (
          <p className="text-center mt-10 text-lg">
            Loading weather information...
          </p>
        )}

        {error && (
          <div className="text-center mt-8 bg-red-500/20
            border border-red-300/30 p-4 rounded-xl">
            {error}
          </div>
        )}

        {!weather && !loading && !error && (
          <div className="text-center mt-20">
            <MapPin
              size={55}
              className="mx-auto mb-4 text-white/60"
            />
            <h2 className="text-2xl font-semibold">
              Search for a city
            </h2>
            <p className="text-white/60 mt-2">
              Enter a city name to see its weather.
            </p>
          </div>
        )}

        {weather && (
          <WeatherCard weather={weather} />
        )}

        <footer className="text-center mt-16
          text-white/50 text-sm">
          Powered by OpenWeatherMap API
        </footer>

      </div>
    </div>
  );
}

export default App;
