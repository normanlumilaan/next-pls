// WMO weather codes (Open-Meteo)
// 0  Clear sky
// 1, 2, 3  Mainly clear, partly cloudy, overcast
// 45, 48  Fog and depositing rime fog
// 51, 53, 55  Drizzle: light, moderate, dense
// 56, 57  Freezing drizzle
// 61, 63, 65  Rain: slight, moderate, heavy
// 66, 67  Freezing rain
// 71, 73, 75  Snow: slight, moderate, heavy
// 77  Snow grains
// 80, 81, 82  Rain showers: slight, moderate, violent
// 85, 86  Snow showers: slight, heavy
// 95, 96, 99  Thunderstorm (+ hail)

export const weatherSymbolMap: Record<number, string> = {
  0: "☀️",
  1: "🌤️",
  2: "⛅",
  3: "☁️",
  45: "🌫️",
  48: "🌫️",
  51: "🌦️",
  53: "🌧️",
  55: "🌧️",
  56: "🌨️",
  57: "🌨️",
  61: "🌦️",
  63: "🌧️",
  65: "🌧️",
  66: "🌨️",
  67: "🌨️",
  71: "🌨️",
  73: "❄️",
  75: "❄️",
  77: "❄️",
  80: "🌦️",
  81: "🌧️",
  82: "🌧️",
  85: "🌨️",
  86: "🌨️",
  95: "⛈️",
  96: "⛈️",
  99: "⛈️",
};

export function getWeatherSymbol(code: number): string {
  return weatherSymbolMap[code] ?? "❓";
}
