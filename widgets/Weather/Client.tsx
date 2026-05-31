"use client";

import { useState, useTransition } from "react";
import type { OpenMeteoWeatherCurrentResponse } from "@/lib/open-meteo/api";
import { getWeatherSymbol } from "@/lib/open-meteo/codes";
import { getWeatherCurrentAction } from "./actions";
import { LOCATIONS, type Location } from "./locations";

type WeatherClientProps = {
  initialLocation: Location;
  initialWeather: OpenMeteoWeatherCurrentResponse;
};

export default function WeatherClient({
  initialLocation,
  initialWeather,
}: WeatherClientProps) {
  const [location, setLocation] = useState(initialLocation);
  const [weather, setWeather] = useState(initialWeather);
  const [isPending, startTransition] = useTransition();

  function onLocationChange(name: string) {
    const nextLocation = LOCATIONS.find((entry) => entry.name === name);
    if (!nextLocation || nextLocation.name === location.name) return;

    setLocation(nextLocation);
    startTransition(() => {
      void getWeatherCurrentAction(nextLocation).then(setWeather);
    });
  }

  return (
    <div className="flex items-center justify-center gap-2">
      <select
        value={location.name}
        onChange={(event) => onLocationChange(event.target.value)}
        disabled={isPending}
        className="bg-transparent text-inherit"
      >
        {LOCATIONS.map((entry) => (
          <option key={entry.name} value={entry.name}>
            {entry.name}
          </option>
        ))}
      </select>
      <span>{getWeatherSymbol(weather.current.weather_code)}</span>
      <span>
        {weather.current.temperature_2m}
        {weather.current_units.temperature_2m}
      </span>
    </div>
  );
}
