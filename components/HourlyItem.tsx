import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import GlassCard from './GlassCard';
import WeatherIcon from './WeatherIcon';
import { HourlyForecast } from '../types/weather';

interface Props {
  item: HourlyForecast;
  isNow?: boolean;
}

export default function HourlyItem({ item, isNow }: Props) {
  return (
    <GlassCard
      padding={12}
      style={[styles.card, isNow && styles.activeCard]}
    >
      <Text style={styles.time}>{item.time}</Text>
      <WeatherIcon condition={item.condition} size={24} />
      <Text style={styles.temp}>{item.temp}°</Text>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    gap: 6,
    minWidth: 64,
    marginRight: 10,
  },
  activeCard: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderColor: 'rgba(255,255,255,0.4)',
  },
  time: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 12,
    fontWeight: '500',
  },
  temp: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
