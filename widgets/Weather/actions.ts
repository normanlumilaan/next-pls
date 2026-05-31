"use server";

import { getWeatherCurrent } from "@/lib/open-meteo/api";
import type { Location } from "./locations";

export async function getWeatherCurrentAction(location: Location) {
  return getWeatherCurrent({ location });
}
