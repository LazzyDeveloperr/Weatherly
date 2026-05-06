import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import WeatherIcon, { conditionLabel } from './WeatherIcon';
import { WeatherData } from '../types/weather';
import { router } from 'expo-router';

interface Props {
  data: WeatherData;
  onMenuPress?: () => void;
  compact?: boolean;
}

export default function CityCard({ data, onMenuPress, compact }: Props) {
  const { city, temperature, condition, gradientColors } = data;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => router.push(`/city/${city.id}`)}
    >
      <LinearGradient
        colors={gradientColors as [string, string, ...string[]]}
        style={[styles.card, compact && styles.compact]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.top}>
          <View>
            <Text style={styles.name}>{city.name}</Text>
            <Text style={styles.country}>{city.country}</Text>
          </View>
          <TouchableOpacity onPress={onMenuPress} hitSlop={10}>
            <Ionicons name="ellipsis-vertical" size={18} color="rgba(255,255,255,0.7)" />
          </TouchableOpacity>
        </View>
        <View style={styles.bottom}>
          <Text style={styles.temp}>{temperature}°</Text>
          <View style={styles.conditionRow}>
            <WeatherIcon condition={condition} size={20} />
            <Text style={styles.condition}>{conditionLabel(condition)}</Text>
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
    overflow: 'hidden',
  },
  compact: {
    marginBottom: 0,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  name: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  country: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 12,
    marginTop: 2,
  },
  bottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  temp: {
    color: '#fff',
    fontSize: 36,
    fontWeight: '700',
  },
  conditionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  condition: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 14,
    fontWeight: '500',
  },
});
