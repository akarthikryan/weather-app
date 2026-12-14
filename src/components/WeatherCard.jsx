
import {
  Droplets,
  Wind,
  Thermometer,
  ArrowDown,
  ArrowUp,
} from "lucide-react";

function WeatherCard({ weather }) {
  const icon = weather.weather[0].icon;

  const details = [
    {
      label: "Feels Like",
      value: `${Math.round(weather.main.feels_like)}°C`,
      icon: <Thermometer />,
    },
    {
      label: "Humidity",
      value: `${weather.main.humidity}%`,
      icon: <Droplets />,
    },
    {
      label: "Wind Speed",
      value: `${weather.wind.speed} m/s`,
      icon: <Wind />,
    },
    {
      label: "Min Temperature",
      value: `${Math.round(weather.main.temp_min)}°C`,
      icon: <ArrowDown />,
    },
    {
      label: "Max Temperature",
      value: `${Math.round(weather.main.temp_max)}°C`,
      icon: <ArrowUp />,
    },
  ];

  return (
    <div className="max-w-xl mx-auto mt-10">

      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold">
          {weather.name}, {weather.sys.country}
        </h2>

        <img
          src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
          alt={weather.weather[0].description}
          className="w-32 h-32 mx-auto"
        />

        <h1 className="text-7xl font-bold">
          {Math.round(weather.main.temp)}°C
        </h1>

        <p className="text-xl capitalize mt-3 text-white/80">
          {weather.weather[0].description}
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">

        {details.map((item) => (
          <div
            key={item.label}
            className="bg-white/15 backdrop-blur-md
            rounded-2xl p-5 border border-white/10"
          >
            <div className="flex items-center gap-2 text-white/70 mb-3">
              {item.icon}
              <span className="text-sm">{item.label}</span>
            </div>

            <h3 className="text-2xl font-bold">
              {item.value}
            </h3>
          </div>
        ))}

      </div>
    </div>
  );
}

export default WeatherCard;
