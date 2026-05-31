import { fetchWeatherAPI, type OpenMeteoAPIWeatherResponse } from "@/lib/open-meteo/fetch";

export type WeatherLocation = {
  name: string;
  latitude: number;
  longitude: number;
};

interface OpenMeteoHourlyUnits {
  time: string;
  weather_code: string;
  temperature_2m: string;
}

interface OpenMeteoHourly {
  time: string[];
  weather_code: number[];
  temperature_2m: number[];
}

export interface OpenMeteoWeatherHourlyForecastResponse extends OpenMeteoAPIWeatherResponse {
  hourly_units: OpenMeteoHourlyUnits;
  hourly: OpenMeteoHourly;
}

interface OpenMeteoCurrentUnits {
  time: string;
  interval: string;
  weather_code: string;
  temperature_2m: string;
  is_day: string;
}

interface OpenMeteoCurrent {
  time: string;
  interval: number;
  weather_code: number;
  temperature_2m: number;
  is_day: 0 | 1;
}

interface OpenMeteoDailyUnits {
  time: string;
  sunrise: string;
  sunset: string;
}

interface OpenMeteoDaily {
  time: string[];
  sunrise: string[];
  sunset: string[];
}

export interface OpenMeteoWeatherCurrentResponse extends OpenMeteoAPIWeatherResponse {
  current_units: OpenMeteoCurrentUnits;
  current: OpenMeteoCurrent;
  daily_units: OpenMeteoDailyUnits;
  daily: OpenMeteoDaily;
}

export async function getWeatherHourlyForecast(): Promise<OpenMeteoWeatherHourlyForecastResponse> {
  return fetchWeatherAPI<OpenMeteoWeatherHourlyForecastResponse>("forecast", {
    latitude: 58.3806,
    longitude: 26.7251,
    hourly: "weather_code,temperature_2m",
    models: "metno_seamless",
    timezone: "auto",
    forecast_days: 1,
  });
}

export async function getWeatherCurrent({
  location,
}: {
  location: WeatherLocation;
}): Promise<OpenMeteoWeatherCurrentResponse> {
  return fetchWeatherAPI<OpenMeteoWeatherCurrentResponse>("forecast", {
    latitude: location.latitude,
    longitude: location.longitude,
    current: "weather_code,temperature_2m,is_day",
    daily: "sunrise,sunset",
    models: "metno_seamless",
    timezone: "auto",
    forecast_days: 1,
  });
}
