import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Cloud, CloudRain, Wind, Droplets, Gauge, Calendar } from "lucide-react";

// Real weather data from context
const weatherData = {
  location: {
    latitude: 37.77493,
    longitude: -122.41942,
    name: "San Francisco",
    country: "United States",
    timezone: "America/Los_Angeles",
  },
  currentWeather: {
    temperature: 56.9,
    feelsLike: 52.3,
    humidity: 89,
    precipitation: 0,
    windSpeed: 13.7,
    windDirection: 281,
    weatherCode: 0,
    time: "2026-02-09T01:00",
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
    highTemps: [63.8, 63.3, 58.1, 59.3, 58.6, 56.2, 53.8],
    lowTemps: [49.2, 48.6, 52.3, 52.6, 50.2, 52, 47.2],
    precipitation: [0, 0.185, 0.327, 0.398, 0.004, 0.079, 0.11],
    precipitationChance: [2, 66, 72, 51, 6, 40, 62],
    maxWind: [13.7, 16.9, 22.6, 15.7, 12.9, 16.4, 23.8],
    weatherCodes: [45, 81, 53, 55, 51, 51, 51],
    sunrise: [
      "2026-02-09T15:05",
      "2026-02-10T15:04",
      "2026-02-11T15:03",
      "2026-02-12T15:02",
      "2026-02-13T15:01",
      "2026-02-14T14:59",
      "2026-02-15T14:58",
    ],
    sunset: [
      "2026-02-10T01:42",
      "2026-02-11T01:43",
      "2026-02-12T01:44",
      "2026-02-13T01:45",
      "2026-02-14T01:46",
      "2026-02-15T01:47",
      "2026-02-16T01:48",
    ],
  },
};

// Weather code to description and emoji mapping
function getWeatherInfo(code: number): { description: string; emoji: string } {
  const weatherMap: Record<number, { description: string; emoji: string }> = {
    0: { description: "Clear sky", emoji: "☀️" },
    1: { description: "Mainly clear", emoji: "🌤️" },
    2: { description: "Partly cloudy", emoji: "⛅" },
    3: { description: "Overcast", emoji: "☁️" },
    45: { description: "Fog", emoji: "🌫️" },
    48: { description: "Depositing rime fog", emoji: "🌫️" },
    51: { description: "Light drizzle", emoji: "🌦️" },
    53: { description: "Moderate drizzle", emoji: "🌦️" },
    55: { description: "Dense drizzle", emoji: "🌧️" },
    61: { description: "Slight rain", emoji: "🌧️" },
    63: { description: "Moderate rain", emoji: "🌧️" },
    65: { description: "Heavy rain", emoji: "⛈️" },
    71: { description: "Slight snow", emoji: "🌨️" },
    73: { description: "Moderate snow", emoji: "❄️" },
    75: { description: "Heavy snow", emoji: "❄️" },
    77: { description: "Snow grains", emoji: "🌨️" },
    80: { description: "Slight rain showers", emoji: "🌦️" },
    81: { description: "Moderate rain showers", emoji: "🌧️" },
    82: { description: "Violent rain showers", emoji: "⛈️" },
    85: { description: "Slight snow showers", emoji: "🌨️" },
    86: { description: "Heavy snow showers", emoji: "❄️" },
    95: { description: "Thunderstorm", emoji: "⛈️" },
    96: { description: "Thunderstorm with slight hail", emoji: "⛈️" },
    99: { description: "Thunderstorm with heavy hail", emoji: "⛈️" },
  };

  return (
    weatherMap[code] || { description: "Unknown", emoji: "🌍" }
  );
}

// Format date to readable string
function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

// Format time from ISO string
function formatTime(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export default function WeatherPage() {
  const { location, currentWeather, forecast } = weatherData;
  const currentCondition = getWeatherInfo(currentWeather.weatherCode);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            {location.name}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            {location.country}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {new Date(currentWeather.time).toLocaleString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "numeric",
              minute: "2-digit",
            })}
          </p>
        </div>

        {/* Current Weather */}
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 dark:from-blue-700 dark:to-blue-800 border-0 text-white">
          <CardHeader>
            <CardTitle className="text-white text-2xl">Current Weather</CardTitle>
            <CardDescription className="text-blue-100">
              {currentCondition.description}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-center gap-4">
              <span className="text-7xl md:text-8xl">{currentCondition.emoji}</span>
              <div className="text-center">
                <div className="text-6xl md:text-7xl font-bold">
                  {Math.round(currentWeather.temperature)}°F
                </div>
                <div className="text-lg text-blue-100 mt-2">
                  Feels like {Math.round(currentWeather.feelsLike)}°F
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-blue-400">
              <div className="flex items-center gap-2">
                <Droplets className="w-5 h-5" />
                <div>
                  <div className="text-sm text-blue-100">Humidity</div>
                  <div className="font-semibold">{currentWeather.humidity}%</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Wind className="w-5 h-5" />
                <div>
                  <div className="text-sm text-blue-100">Wind</div>
                  <div className="font-semibold">
                    {Math.round(currentWeather.windSpeed)} mph
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <CloudRain className="w-5 h-5" />
                <div>
                  <div className="text-sm text-blue-100">Precipitation</div>
                  <div className="font-semibold">
                    {currentWeather.precipitation} in
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Gauge className="w-5 h-5" />
                <div>
                  <div className="text-sm text-blue-100">Wind Dir</div>
                  <div className="font-semibold">{currentWeather.windDirection}°</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 7-Day Forecast */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            7-Day Forecast
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {forecast.dates.map((date, index) => {
              const weatherInfo = getWeatherInfo(forecast.weatherCodes[index]);
              return (
                <Card
                  key={date}
                  className="hover:shadow-lg transition-shadow duration-200"
                >
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {formatDate(date)}
                    </CardTitle>
                    <CardDescription>
                      {weatherInfo.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-4xl">{weatherInfo.emoji}</span>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                          {Math.round(forecast.highTemps[index])}°
                        </div>
                        <div className="text-lg text-blue-600 dark:text-blue-400">
                          {Math.round(forecast.lowTemps[index])}°
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 dark:text-gray-400 flex items-center gap-1">
                          <CloudRain className="w-4 h-4" />
                          Rain
                        </span>
                        <span className="font-medium">
                          {forecast.precipitationChance[index]}%
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 dark:text-gray-400 flex items-center gap-1">
                          <Droplets className="w-4 h-4" />
                          Precip.
                        </span>
                        <span className="font-medium">
                          {forecast.precipitation[index]} in
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 dark:text-gray-400 flex items-center gap-1">
                          <Wind className="w-4 h-4" />
                          Wind
                        </span>
                        <span className="font-medium">
                          {Math.round(forecast.maxWind[index])} mph
                        </span>
                      </div>
                    </div>

                    <div className="pt-2 border-t text-xs space-y-1 text-gray-600 dark:text-gray-400">
                      <div>🌅 {formatTime(forecast.sunrise[index])}</div>
                      <div>🌇 {formatTime(forecast.sunset[index])}</div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
