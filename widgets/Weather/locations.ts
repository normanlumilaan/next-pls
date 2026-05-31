export const LOCATIONS = [
  {
    name: "Tartu",
    latitude: 58.3806,
    longitude: 26.7251,
  },
  {
    name: "Stockholm",
    latitude: 59.3294,
    longitude: 18.0687,
  },
  {
    name: "Baghdad",
    latitude: 33.3406,
    longitude: 44.4009,
  },
] as const;

export type Location = (typeof LOCATIONS)[number];

export const DEFAULT_LOCATION = LOCATIONS[0];
