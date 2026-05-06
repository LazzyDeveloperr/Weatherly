import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import WeatherIcon from './WeatherIcon';
import { DailyForecast } from '../types/weather';

interface Props {
  item: DailyForecast;
}

export default function WeeklyItem({ item }: Props) {
  return (
    <View style={styles.row}>
      <Text style={styles.day}>{item.day}</Text>
      <Text style={styles.date}>{item.date}</Text>
      <WeatherIcon condition={item.condition} size={22} />
      <View style={styles.temps}>
        <Text style={styles.min}>{item.minTemp}°</Text>
        <View style={styles.bar}>
          <View style={styles.barFill} />
        </View>
        <Text style={styles.max}>{item.maxTemp}°</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
  },
  day: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    width: 44,
  },
  date: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 12,
    flex: 1,
    marginLeft: 4,
  },
  temps: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginLeft: 8,
  },
  min: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 14,
    fontWeight: '500',
    width: 32,
    textAlign: 'right',
  },
  max: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
    width: 32,
  },
  bar: {
    width: 60,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  barFill: {
    width: '70%',
    height: '100%',
    backgroundColor: '#FFD700',
    borderRadius: 2,
  },
});
