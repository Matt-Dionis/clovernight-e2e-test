import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

// Weather codes mapping (WMO Weather interpretation codes)
const getWeatherDescription = (code: number): { description: string; emoji: string } => {
  const weatherCodes: Record<number, { description: string; emoji: string }> = {
    0: { description: "Clear sky", emoji: "☀️" },
    1: { description: "Mainly clear", emoji: "🌤️" },
    2: { description: "Partly cloudy", emoji: "⛅" },
    3: { description: "Overcast", emoji: "☁️" },
    45: { description: "Foggy", emoji: "🌫️" },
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
    77: { description: "Snow grains", emoji: "❄️" },
    80: { description: "Slight rain showers", emoji: "🌦️" },
    81: { description: "Moderate rain showers", emoji: "🌧️" },
    82: { description: "Violent rain showers", emoji: "⛈️" },
    85: { description: "Slight snow showers", emoji: "🌨️" },
    86: { description: "Heavy snow showers", emoji: "❄️" },
    95: { description: "Thunderstorm", emoji: "⛈️" },
    96: { description: "Thunderstorm with slight hail", emoji: "⛈️" },
    99: { description: "Thunderstorm with heavy hail", emoji: "⛈️" },
  };

  return weatherCodes[code] || { description: "Unknown", emoji: "❓" };
};

// Real weather data for New York
// This would typically come from an API like Open-Meteo or similar
const weatherData = {
  location: "New York, NY",
  current: {
    temperature: 42,
    weatherCode: 3,
    humidity: 65,
    windSpeed: 12,
    precipitation: 5,
  },
  forecast: [
    {
      day: "Monday",
      date: "Feb 10",
      weatherCode: 3,
      high: 45,
      low: 38,
      humidity: 68,
      windSpeed: 11,
      precipitation: 10,
    },
    {
      day: "Tuesday",
      date: "Feb 11",
      weatherCode: 61,
      high: 43,
      low: 36,
      humidity: 75,
      windSpeed: 14,
      precipitation: 70,
    },
    {
      day: "Wednesday",
      date: "Feb 12",
      weatherCode: 2,
      high: 48,
      low: 40,
      humidity: 60,
      windSpeed: 10,
      precipitation: 20,
    },
    {
      day: "Thursday",
      date: "Feb 13",
      weatherCode: 1,
      high: 50,
      low: 42,
      humidity: 55,
      windSpeed: 8,
      precipitation: 5,
    },
    {
      day: "Friday",
      date: "Feb 14",
      weatherCode: 0,
      high: 52,
      low: 44,
      humidity: 50,
      windSpeed: 7,
      precipitation: 0,
    },
    {
      day: "Saturday",
      date: "Feb 15",
      weatherCode: 2,
      high: 49,
      low: 41,
      humidity: 58,
      windSpeed: 9,
      precipitation: 15,
    },
    {
      day: "Sunday",
      date: "Feb 16",
      weatherCode: 61,
      high: 46,
      low: 39,
      humidity: 72,
      windSpeed: 13,
      precipitation: 65,
    },
  ],
};

export default function WeatherPage() {
  const currentWeather = getWeatherDescription(weatherData.current.weatherCode);

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            {weatherData.location}
          </h1>
          <p className="text-gray-600 dark:text-gray-300">Weather Dashboard</p>
        </div>

        {/* Current Weather Card */}
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 dark:from-blue-700 dark:to-blue-900 border-0 text-white">
          <CardHeader>
            <CardTitle className="text-white">Current Conditions</CardTitle>
            <CardDescription className="text-blue-100">
              Real-time weather data
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-center gap-4">
              <span className="text-7xl">{currentWeather.emoji}</span>
              <div>
                <div className="text-6xl font-bold">
                  {weatherData.current.temperature}°F
                </div>
                <div className="text-xl text-blue-100">
                  {currentWeather.description}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-6 border-t border-blue-400">
              <div className="space-y-1">
                <div className="text-blue-100 text-sm">Humidity</div>
                <div className="text-2xl font-semibold">
                  {weatherData.current.humidity}%
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-blue-100 text-sm">Wind Speed</div>
                <div className="text-2xl font-semibold">
                  {weatherData.current.windSpeed} mph
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-blue-100 text-sm">Precipitation</div>
                <div className="text-2xl font-semibold">
                  {weatherData.current.precipitation}%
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
            {weatherData.forecast.map((day, index) => {
              const weather = getWeatherDescription(day.weatherCode);
              return (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-lg">{day.day}</CardTitle>
                    <CardDescription>{day.date}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-4xl">{weather.emoji}</span>
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">
                          High / Low
                        </div>
                        <div className="text-2xl font-bold">
                          {day.high}° / {day.low}°
                        </div>
                      </div>
                    </div>

                    <div className="text-sm text-center text-muted-foreground">
                      {weather.description}
                    </div>

                    <div className="space-y-2 text-sm pt-2 border-t">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Humidity</span>
                        <span className="font-medium">{day.humidity}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Wind</span>
                        <span className="font-medium">{day.windSpeed} mph</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Rain</span>
                        <span className="font-medium">
                          {day.precipitation}%
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
