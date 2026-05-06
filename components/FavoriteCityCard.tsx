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
  fullWidth?: boolean;
}

export default function FavoriteCityCard({ data, onMenuPress, fullWidth }: Props) {
  const { city, temperature, condition, gradientColors } = data;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      style={fullWidth ? styles.fullWidth : styles.halfWidth}
      onPress={() => router.push(`/city/${city.id}`)}
    >
      <LinearGradient
        colors={gradientColors as [string, string, ...string[]]}
        style={styles.card}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <TouchableOpacity style={styles.menu} onPress={onMenuPress} hitSlop={10}>
          <Ionicons name="ellipsis-vertical" size={16} color="rgba(255,255,255,0.7)" />
        </TouchableOpacity>
        <Text style={styles.name}>{city.name}</Text>
        <Text style={styles.temp}>{temperature}°</Text>
        <View style={styles.condRow}>
          <WeatherIcon condition={condition} size={16} />
          <Text style={styles.condition}>{conditionLabel(condition)}</Text>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  halfWidth: { width: '48%' },
  fullWidth: { width: '100%' },
  card: {
    borderRadius: 20,
    padding: 16,
    height: 130,
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  menu: {
    position: 'absolute',
    top: 12,
    right: 12,
  },
  name: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 4,
  },
  temp: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
  },
  condRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  condition: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
  },
});
