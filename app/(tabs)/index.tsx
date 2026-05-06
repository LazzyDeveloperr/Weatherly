import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import GlassCard from '../../components/GlassCard';
import WeatherIcon, { conditionLabel } from '../../components/WeatherIcon';
import HourlyItem from '../../components/HourlyItem';
import WeeklyItem from '../../components/WeeklyItem';
import StatCard from '../../components/StatCard';
import { CITIES_DATA } from '../../data/mockData';

const homeCity = CITIES_DATA[0]; // New York

export default function HomeScreen() {
  const {
    city, temperature, feelsLike, condition, humidity, windSpeed,
    windDirection, uvIndex, uvLabel, pressure, hourly, daily, gradientColors,
  } = homeCity;

  return (
    <LinearGradient
      colors={gradientColors as [string, string, ...string[]]}
      style={styles.bg}
    >
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safe}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scroll}
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity hitSlop={10}>
              <Ionicons name="menu" size={24} color="#fff" />
            </TouchableOpacity>
            <View style={styles.cityRow}>
              <Ionicons name="location" size={14} color="rgba(255,255,255,0.8)" />
              <Text style={styles.cityName}>{city.name}</Text>
            </View>
            <TouchableOpacity onPress={() => router.push('/alerts' as any)} hitSlop={10}>
              <Ionicons name="notifications-outline" size={24} color="#fff" />
            </TouchableOpacity>
          </View>

          <Text style={styles.date}>Mon, 20 May • 09:41 AM</Text>

          {/* Main weather */}
          <View style={styles.mainWeather}>
            <View>
              <Text style={styles.temperature}>{temperature}°</Text>
              <Text style={styles.condition}>{conditionLabel(condition)}</Text>
              <Text style={styles.feelsLike}>Feels like {feelsLike}°</Text>
            </View>
            <WeatherIcon condition={condition} size={100} />
          </View>

          {/* Stats row */}
          <GlassCard style={styles.statsRow} padding={12}>
            <View style={styles.stat}>
              <Ionicons name="water" size={16} color="rgba(255,255,255,0.6)" />
              <Text style={styles.statVal}>{humidity}%</Text>
              <Text style={styles.statLabel}>Humidity</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Ionicons name="speedometer" size={16} color="rgba(255,255,255,0.6)" />
              <Text style={styles.statVal}>{windSpeed} km/h</Text>
              <Text style={styles.statLabel}>Wind</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Ionicons name="sunny" size={16} color="rgba(255,255,255,0.6)" />
              <Text style={styles.statVal}>{uvIndex}</Text>
              <Text style={[styles.statLabel, styles.statLabelOrange]}>{uvLabel}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Ionicons name="cloud" size={16} color="rgba(255,255,255,0.6)" />
              <Text style={styles.statVal}>{pressure}</Text>
              <Text style={styles.statLabel}>hPa</Text>
            </View>
          </GlassCard>

          {/* Hourly forecast */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Hourly Forecast</Text>
            <TouchableOpacity>
              <Text style={styles.viewAll}>View all</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.hourlyScroll}>
            {hourly.map((item, i) => (
              <HourlyItem key={i} item={item} isNow={i === 0} />
            ))}
          </ScrollView>

          {/* Weekly forecast */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Weekly Forecast</Text>
            <TouchableOpacity>
              <Text style={styles.viewAll}>View all</Text>
            </TouchableOpacity>
          </View>
          <GlassCard padding={16} style={styles.weekCard}>
            {daily.slice(0, 5).map((item, i) => (
              <WeeklyItem key={i} item={item} />
            ))}
          </GlassCard>

          <View style={{ height: 100 }} />
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },
  safe: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingTop: 8 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  cityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  cityName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  date: {
    color: 'rgba(255,255,255,0.55)',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 20,
  },
  mainWeather: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    paddingHorizontal: 4,
  },
  temperature: {
    color: '#fff',
    fontSize: 80,
    fontWeight: '200',
    lineHeight: 88,
  },
  condition: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 4,
  },
  feelsLike: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 14,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 24,
  },
  stat: {
    alignItems: 'center',
    gap: 3,
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  statVal: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
  statLabel: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 10,
  },
  statLabelOrange: {
    color: '#FF8C42',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  viewAll: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 13,
  },
  hourlyScroll: {
    marginBottom: 24,
  },
  weekCard: {
    marginBottom: 12,
  },
});
