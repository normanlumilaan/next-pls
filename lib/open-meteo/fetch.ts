import { ErrorPublicAPI } from "@/lib/error/ErrorPublicAPI";

const BASE_URL = "https://api.open-meteo.com/v1/";

export interface OpenMeteoAPIWeatherResponse {
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
}

export interface OpenMeteoAPIFetchParams {
  latitude: number;
  longitude: number;
  hourly?: string;
  current?: string;
  daily?: string;
  models?: string;
  timezone?: string;
  forecast_days?: number;
}

export async function fetchWeatherAPI<T>(path: string, params: OpenMeteoAPIFetchParams ): Promise<T> {

  const url = new URL(path, BASE_URL);

  for (const [key, value] of Object.entries(params)) {
    if (value) {
      url.searchParams.set(key, value.toString());
    }
  }

  let response: Response;

  try {
    response = await fetch(url.toString());
  } catch (error) {
    throw new ErrorPublicAPI("WeatherAPIError", `Network request failed for ${url.toString()}`, {
      path: url.toString(),
      url: url.toString(),
      cause: error, 
    });
  }

  if (!response.ok) {
    throw new ErrorPublicAPI("WeatherAPIError", `Weather API request failed with ${response.status} ${response.statusText}`, {
      path: url.toString(),
      url: url.toString(),
      status: response.status,
    });
  }

  return response.json() as Promise<T>;
}

