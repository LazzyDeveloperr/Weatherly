export type WeatherCondition =
  | 'sunny'
  | 'partly_cloudy'
  | 'cloudy'
  | 'rainy'
  | 'stormy'
  | 'foggy'
  | 'snowy'
  | 'windy';

export type AlertSeverity = 'warning' | 'danger' | 'info';

export interface City {
  id: string;
  name: string;
  country: string;
  lat: number;
  lon: number;
}

export interface HourlyForecast {
  time: string;
  temp: number;
  condition: WeatherCondition;
}

export interface DailyForecast {
  date: string;
  day: string;
  minTemp: number;
  maxTemp: number;
  condition: WeatherCondition;
}

export interface WeatherData {
  city: City;
  temperature: number;
  feelsLike: number;
  condition: WeatherCondition;
  humidity: number;
  windSpeed: number;
  windDirection: string;
  uvIndex: number;
  uvLabel: string;
  pressure: number;
  visibility: number;
  precipitation: number;
  airQuality: number;
  airQualityLabel: string;
  hourly: HourlyForecast[];
  daily: DailyForecast[];
  gradientColors: string[];
}

export interface WeatherAlert {
  id: string;
  severity: AlertSeverity;
  title: string;
  city: string;
  country: string;
  description: string;
  date: string;
  time: string;
}

export interface AppSettings {
  temperatureUnit: 'celsius' | 'fahrenheit';
  windSpeedUnit: 'kmh' | 'mph';
  themeMode: 'light' | 'dark' | 'auto';
  notifications: boolean;
  weatherAlerts: boolean;
  backgroundEffects: boolean;
}
