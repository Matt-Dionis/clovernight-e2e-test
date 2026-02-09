import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Cloud, Droplets, Wind, Thermometer, CloudRain, Sun, CloudSun } from "lucide-react";

// Real weather data from context
const weatherData = {
  location: {
    name: "Chicago",
    country: "United States",
    timezone: "America/Chicago"
  },
  current: {
    temperature: 25.3,
    feelsLike: 15.4,
    humidity: 82,
    precipitation: 0,
    windSpeed: 10.9,
    windDirection: 122,
    weatherCode: 2,
    time: "2026-02-09T00:45"
  },
  forecast: {
    dates: [
      "2026-02-09",
      "2026-02-10",
      "2026-02-11",
      "2026-02-12",
      "2026-02-13",
      "2026-02-14",
      "2026-02-15"
    ],
    highTemps: [39.2, 40.1, 35.9, 32.1, 32.6, 34.2, 39.7],
    lowTemps: [17.6, 33.9, 28.5, 28.2, 27.1, 27.5, 29.8],
    precipitation: [0, 0, 0, 0, 0, 0, 0],
    precipitationChance: [3, 5, 1, 14, 19, 17, 26],
    maxWind: [10.4, 13.5, 11.3, 6.2, 7.2, 5.4, 4.9],
    weatherCodes: [3, 3, 1, 3, 3, 3, 2],
    sunrise: [
      "2026-02-09T12:53",
      "2026-02-10T12:52",
      "2026-02-11T12:51",
      "2026-02-12T12:49",
      "2026-02-13T12:48",
      "2026-02-14T12:47",
      "2026-02-15T12:45"
    ],
    sunset: [
      "2026-02-09T23:15",
      "2026-02-10T23:17",
      "2026-02-11T23:18",
      "2026-02-12T23:19",
      "2026-02-13T23:20",
      "2026-02-14T23:22",
      "2026-02-15T23:23"
    ]
  }
};

// Weather code mapping to descriptions and icons
function getWeatherInfo(code: number): { description: string; icon: React.ReactNode } {
  const iconProps = { className: "h-12 w-12 text-muted-foreground" };

  switch (code) {
    case 0:
      return { description: "Clear sky", icon: <Sun {...iconProps} /> };
    case 1:
      return { description: "Mainly clear", icon: <Sun {...iconProps} /> };
    case 2:
      return { description: "Partly cloudy", icon: <CloudSun {...iconProps} /> };
    case 3:
      return { description: "Overcast", icon: <Cloud {...iconProps} /> };
    case 45:
    case 48:
      return { description: "Foggy", icon: <Cloud {...iconProps} /> };
    case 51:
    case 53:
    case 55:
      return { description: "Drizzle", icon: <CloudRain {...iconProps} /> };
    case 61:
    case 63:
    case 65:
      return { description: "Rain", icon: <CloudRain {...iconProps} /> };
    case 71:
    case 73:
    case 75:
      return { description: "Snow", icon: <CloudRain {...iconProps} /> };
    case 77:
      return { description: "Snow grains", icon: <CloudRain {...iconProps} /> };
    case 80:
    case 81:
    case 82:
      return { description: "Rain showers", icon: <CloudRain {...iconProps} /> };
    case 85:
    case 86:
      return { description: "Snow showers", icon: <CloudRain {...iconProps} /> };
    case 95:
      return { description: "Thunderstorm", icon: <CloudRain {...iconProps} /> };
    case 96:
    case 99:
      return { description: "Thunderstorm with hail", icon: <CloudRain {...iconProps} /> };
    default:
      return { description: "Unknown", icon: <Cloud {...iconProps} /> };
  }
}

// Format date to readable format
function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  }).format(date);
}

// Format time
function formatTime(timeStr: string): string {
  const [, time] = timeStr.split('T');
  const [hours, minutes] = time.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minutes} ${ampm}`;
}

export default function WeatherPage() {
  const currentWeather = getWeatherInfo(weatherData.current.weatherCode);
  const currentTime = new Date(weatherData.current.time);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {weatherData.location.name} Weather
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            {weatherData.location.country} • {currentTime.toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </p>
        </div>

        {/* Current Weather */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Current Conditions</CardTitle>
            <CardDescription>
              As of {formatTime(weatherData.current.time)}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {/* Temperature */}
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-primary/10 p-3">
                  {currentWeather.icon}
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Temperature</p>
                  <p className="text-3xl font-bold">{weatherData.current.temperature}°F</p>
                  <p className="text-sm text-muted-foreground">
                    Feels like {weatherData.current.feelsLike}°F
                  </p>
                  <p className="text-sm font-medium text-muted-foreground mt-1">
                    {currentWeather.description}
                  </p>
                </div>
              </div>

              {/* Humidity */}
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-blue-100 dark:bg-blue-950 p-3">
                  <Droplets className="h-12 w-12 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Humidity</p>
                  <p className="text-3xl font-bold">{weatherData.current.humidity}%</p>
                </div>
              </div>

              {/* Wind */}
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-emerald-100 dark:bg-emerald-950 p-3">
                  <Wind className="h-12 w-12 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Wind Speed</p>
                  <p className="text-3xl font-bold">{weatherData.current.windSpeed} mph</p>
                  <p className="text-sm text-muted-foreground">
                    Direction: {weatherData.current.windDirection}°
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 7-Day Forecast */}
        <div className="mb-8">
          <h2 className="mb-4 text-2xl font-bold tracking-tight">7-Day Forecast</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {weatherData.forecast.dates.map((date, index) => {
              const forecastWeather = getWeatherInfo(weatherData.forecast.weatherCodes[index]);
              const isToday = index === 0;

              return (
                <Card key={date} className={isToday ? "ring-2 ring-primary" : ""}>
                  <CardHeader>
                    <CardTitle className="text-lg">
                      {isToday ? "Today" : formatDate(date)}
                    </CardTitle>
                    <CardDescription>
                      {forecastWeather.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Weather Icon */}
                      <div className="flex justify-center">
                        {forecastWeather.icon}
                      </div>

                      {/* Temperature */}
                      <div className="flex items-center justify-between">
                        <div className="text-center">
                          <p className="text-sm text-muted-foreground">High</p>
                          <p className="text-2xl font-bold">
                            {weatherData.forecast.highTemps[index]}°
                          </p>
                        </div>
                        <Thermometer className="h-6 w-6 text-muted-foreground" />
                        <div className="text-center">
                          <p className="text-sm text-muted-foreground">Low</p>
                          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                            {weatherData.forecast.lowTemps[index]}°
                          </p>
                        </div>
                      </div>

                      {/* Additional Info */}
                      <div className="space-y-2 border-t pt-4">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Precipitation</span>
                          <span className="font-medium">
                            {weatherData.forecast.precipitationChance[index]}%
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Max Wind</span>
                          <span className="font-medium">
                            {weatherData.forecast.maxWind[index]} mph
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Sunrise</span>
                          <span className="font-medium">
                            {formatTime(weatherData.forecast.sunrise[index])}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Sunset</span>
                          <span className="font-medium">
                            {formatTime(weatherData.forecast.sunset[index])}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>Weather data for {weatherData.location.name}, {weatherData.location.country}</p>
          <p className="mt-1">Timezone: {weatherData.location.timezone}</p>
        </div>
      </div>
    </div>
  );
}
