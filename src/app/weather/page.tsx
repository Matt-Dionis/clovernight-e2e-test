import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Cloud, CloudRain, CloudSnow, Droplets, Wind } from "lucide-react";

// Weather data from the context pipeline
const weatherData = {
  location: {
    latitude: 40.71427,
    longitude: -74.00597,
    name: "New York",
    country: "United States",
    timezone: "America/New_York",
  },
  currentWeather: {
    temperature: 12.2,
    feelsLike: 0.3,
    humidity: 52,
    precipitation: 0,
    windSpeed: 12.1,
    windDirection: 309,
    weatherCode: 0,
    time: "2026-02-09T00:30",
  },
  forecast: {
    dates: [
      "2026-02-09",
      "2026-02-10",
      "2026-02-11",
      "2026-02-12",
      "2026-02-13",
      "2026-02-14",
      "2026-02-15",
    ],
    highTemps: [25.8, 30.6, 35.3, 33, 33.2, 34.7, 34.3],
    lowTemps: [4, 13, 30.9, 26.2, 20.7, 22.4, 26.7],
    precipitation: [0, 0, 0.091, 0, 0, 0, 0],
    precipitationChance: [1, 15, 15, 4, 2, 10, 24],
    maxWind: [11.8, 7.4, 14.8, 15.4, 14.6, 7.3, 6],
    weatherCodes: [3, 3, 73, 3, 2, 0, 3],
    sunrise: [
      "2026-02-09T11:56",
      "2026-02-10T11:55",
      "2026-02-11T11:54",
      "2026-02-12T11:53",
      "2026-02-13T11:52",
      "2026-02-14T11:50",
      "2026-02-15T11:49",
    ],
    sunset: [
      "2026-02-09T22:23",
      "2026-02-10T22:24",
      "2026-02-11T22:25",
      "2026-02-12T22:26",
      "2026-02-13T22:28",
      "2026-02-14T22:29",
      "2026-02-15T22:30",
    ],
  },
};

// WMO Weather interpretation codes
function getWeatherDescription(code: number): string {
  const weatherDescriptions: Record<number, string> = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Foggy",
    48: "Depositing rime fog",
    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    56: "Light freezing drizzle",
    57: "Dense freezing drizzle",
    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",
    66: "Light freezing rain",
    67: "Heavy freezing rain",
    71: "Slight snow fall",
    73: "Moderate snow fall",
    75: "Heavy snow fall",
    77: "Snow grains",
    80: "Slight rain showers",
    81: "Moderate rain showers",
    82: "Violent rain showers",
    85: "Slight snow showers",
    86: "Heavy snow showers",
    95: "Thunderstorm",
    96: "Thunderstorm with slight hail",
    99: "Thunderstorm with heavy hail",
  };
  return weatherDescriptions[code] || "Unknown";
}

function getWeatherEmoji(code: number): string {
  if (code === 0) return "☀️";
  if (code >= 1 && code <= 3) return "⛅";
  if (code >= 45 && code <= 48) return "🌫️";
  if (code >= 51 && code <= 67) return "🌧️";
  if (code >= 71 && code <= 77) return "❄️";
  if (code >= 80 && code <= 86) return "🌦️";
  if (code >= 95) return "⛈️";
  return "🌤️";
}

function getWindDirection(degrees: number): string {
  const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const index = Math.round(degrees / 45) % 8;
  return directions[index];
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric"
  });
}

function formatTime(timeString: string): string {
  const [_, time] = timeString.split("T");
  const [hour, minute] = time.split(":");
  const hourNum = parseInt(hour, 10);
  const ampm = hourNum >= 12 ? "PM" : "AM";
  const displayHour = hourNum % 12 || 12;
  return `${displayHour}:${minute} ${ampm}`;
}

export default function WeatherPage() {
  const { location, currentWeather, forecast } = weatherData;

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 p-4 md:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Weather Dashboard
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            {location.name}, {location.country}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Last updated: {formatTime(currentWeather.time)}
          </p>
        </div>

        {/* Current Weather - Large Card */}
        <Card className="mb-8 bg-gradient-to-br from-blue-500 to-blue-600 dark:from-blue-700 dark:to-blue-800 text-white border-none shadow-xl">
          <CardHeader>
            <CardTitle className="text-white text-2xl">Current Weather</CardTitle>
            <CardDescription className="text-blue-100">
              {formatDate(currentWeather.time)}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Temperature */}
              <div className="flex flex-col items-center justify-center p-6 bg-white/10 rounded-lg backdrop-blur-sm">
                <div className="text-6xl mb-2">
                  {getWeatherEmoji(currentWeather.weatherCode)}
                </div>
                <div className="text-5xl font-bold mb-2">
                  {Math.round(currentWeather.temperature)}°F
                </div>
                <div className="text-blue-100 text-sm">
                  Feels like {Math.round(currentWeather.feelsLike)}°F
                </div>
                <div className="text-blue-50 text-xs mt-1">
                  {getWeatherDescription(currentWeather.weatherCode)}
                </div>
              </div>

              {/* Humidity */}
              <div className="flex flex-col items-center justify-center p-6 bg-white/10 rounded-lg backdrop-blur-sm">
                <Droplets className="w-12 h-12 mb-3 text-blue-100" />
                <div className="text-3xl font-bold mb-1">
                  {currentWeather.humidity}%
                </div>
                <div className="text-blue-100 text-sm">Humidity</div>
              </div>

              {/* Wind */}
              <div className="flex flex-col items-center justify-center p-6 bg-white/10 rounded-lg backdrop-blur-sm">
                <Wind className="w-12 h-12 mb-3 text-blue-100" />
                <div className="text-3xl font-bold mb-1">
                  {currentWeather.windSpeed} mph
                </div>
                <div className="text-blue-100 text-sm">
                  Wind {getWindDirection(currentWeather.windDirection)}
                </div>
              </div>

              {/* Precipitation */}
              <div className="flex flex-col items-center justify-center p-6 bg-white/10 rounded-lg backdrop-blur-sm">
                <CloudRain className="w-12 h-12 mb-3 text-blue-100" />
                <div className="text-3xl font-bold mb-1">
                  {currentWeather.precipitation} in
                </div>
                <div className="text-blue-100 text-sm">Precipitation</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 7-Day Forecast */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            7-Day Forecast
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {forecast.dates.map((date, index) => (
              <Card key={date} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">
                    {formatDate(date)}
                  </CardTitle>
                  <CardDescription className="text-xs">
                    {getWeatherDescription(forecast.weatherCodes[index])}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Weather Icon & Temps */}
                  <div className="flex items-center justify-between">
                    <div className="text-5xl">
                      {getWeatherEmoji(forecast.weatherCodes[index])}
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-gray-900 dark:text-white">
                        {Math.round(forecast.highTemps[index])}°
                      </div>
                      <div className="text-lg text-gray-500 dark:text-gray-400">
                        {Math.round(forecast.lowTemps[index])}°
                      </div>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-2 text-sm">
                    {/* Precipitation */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                        <CloudRain className="w-4 h-4" />
                        <span>Precipitation</span>
                      </div>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {forecast.precipitationChance[index]}%
                      </span>
                    </div>

                    {/* Amount if any */}
                    {forecast.precipitation[index] > 0 && (
                      <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                        <span>Amount</span>
                        <span>{forecast.precipitation[index].toFixed(2)} in</span>
                      </div>
                    )}

                    {/* Wind */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                        <Wind className="w-4 h-4" />
                        <span>Max Wind</span>
                      </div>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {forecast.maxWind[index]} mph
                      </span>
                    </div>

                    {/* Sunrise & Sunset */}
                    <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 pt-2 border-t border-gray-200 dark:border-gray-700">
                      <div>
                        <span className="mr-1">🌅</span>
                        {formatTime(forecast.sunrise[index])}
                      </div>
                      <div>
                        <span className="mr-1">🌇</span>
                        {formatTime(forecast.sunset[index])}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>Location: {location.latitude.toFixed(5)}°N, {Math.abs(location.longitude).toFixed(5)}°W</p>
          <p>Timezone: {location.timezone}</p>
        </div>
      </div>
    </div>
  );
}
