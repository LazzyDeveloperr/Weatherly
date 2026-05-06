import React from 'react';
import { View } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { WeatherCondition } from '../types/weather';

interface Props {
  condition: WeatherCondition;
  size?: number;
  color?: string;
}

export default function WeatherIcon({ condition, size = 32, color = '#fff' }: Props) {
  switch (condition) {
    case 'sunny':
      return <Ionicons name="sunny" size={size} color="#FFD700" />;
    case 'partly_cloudy':
      return <Ionicons name="partly-sunny" size={size} color={color} />;
    case 'cloudy':
      return <Ionicons name="cloudy" size={size} color={color} />;
    case 'rainy':
      return <Ionicons name="rainy" size={size} color={color} />;
    case 'stormy':
      return <Ionicons name="thunderstorm" size={size} color={color} />;
    case 'foggy':
      return <MaterialCommunityIcons name="weather-fog" size={size} color={color} />;
    case 'snowy':
      return <Ionicons name="snow" size={size} color={color} />;
    case 'windy':
      return <MaterialCommunityIcons name="weather-windy" size={size} color={color} />;
    default:
      return <Ionicons name="cloudy" size={size} color={color} />;
  }
}

export function conditionLabel(condition: WeatherCondition): string {
  const labels: Record<WeatherCondition, string> = {
    sunny: 'Sunny',
    partly_cloudy: 'Partly Cloudy',
    cloudy: 'Cloudy',
    rainy: 'Rainy',
    stormy: 'Stormy',
    foggy: 'Foggy',
    snowy: 'Snowy',
    windy: 'Windy',
  };
  return labels[condition] ?? 'Unknown';
}
