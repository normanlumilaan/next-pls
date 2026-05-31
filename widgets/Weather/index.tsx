import WeatherClient from "./Client";
import { DEFAULT_LOCATION } from "./locations";
import { getWeatherCurrent } from "@/lib/open-meteo/api";

export default async function Weather() {
  const weather = await getWeatherCurrent({ location: DEFAULT_LOCATION });

  return (
    <WeatherClient
      initialLocation={DEFAULT_LOCATION}
      initialWeather={weather}
    />
  );
}
