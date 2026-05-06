import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import GlassCard from '../../components/GlassCard';
import WeatherIcon, { conditionLabel } from '../../components/WeatherIcon';
import HourlyItem from '../../components/HourlyItem';
import WeeklyItem from '../../components/WeeklyItem';
import TemperatureChart from '../../components/TemperatureChart';
import { getCityById } from '../../data/mockData';
import { useWeather } from '../../store/WeatherContext';

const TABS = ['Overview', 'Precipitation', 'Wind', 'Air Quality'] as const;
type Tab = typeof TABS[number];

export default function CityDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { state, dispatch } = useWeather();
  const [activeTab, setActiveTab] = useState<Tab>('Overview');

  const data = getCityById(id);

  if (!data) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>City not found</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const isFavorite = state.favorites.includes(id);
  const {
    city, temperature, feelsLike, condition, humidity, windSpeed,
    windDirection, uvIndex, uvLabel, pressure, precipitation,
    airQuality, airQualityLabel, hourly, daily, gradientColors,
  } = data;

  const toggleFavorite = () => {
    if (isFavorite) {
      dispatch({ type: 'REMOVE_FAVORITE', cityId: id });
    } else {
      dispatch({ type: 'ADD_FAVORITE', cityId: id });
    }
  };

  return (
    <LinearGradient
      colors={gradientColors as [string, string, ...string[]]}
      style={styles.bg}
    >
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safe}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} hitSlop={10}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{city.name}</Text>
          <TouchableOpacity onPress={toggleFavorite} hitSlop={10}>
            <Ionicons
              name={isFavorite ? 'star' : 'star-outline'}
              size={24}
              color={isFavorite ? '#FFD700' : '#fff'}
            />
          </TouchableOpacity>
        </View>

        {/* Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.tabsScroll}
          contentContainerStyle={styles.tabs}
        >
          {TABS.map(tab => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[styles.tab, activeTab === tab && styles.tabActive]}
            >
              <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scroll}
        >
          {activeTab === 'Overview' && (
            <>
              {/* Main temp */}
              <View style={styles.mainRow}>
                <View>
                  <Text style={styles.tempLabel}>Temperature</Text>
                  <Text style={styles.temp}>{temperature}°</Text>
                  <Text style={styles.minMax}>
                    Min {data.daily[0].minTemp}° / Max {data.daily[0].maxTemp}°
                  </Text>
                </View>
                <WeatherIcon condition={condition} size={70} />
              </View>

              {/* Chart */}
              <GlassCard padding={16} style={styles.chartCard}>
                <TemperatureChart data={hourly} />
              </GlassCard>

              {/* Stat grid */}
              <View style={styles.statGrid}>
                <GlassCard padding={16} style={styles.statCard}>
                  <Ionicons name="rainy" size={20} color="rgba(255,255,255,0.6)" />
                  <Text style={styles.statVal}>{precipitation}%</Text>
                  <Text style={styles.statLabel}>Chance of rain</Text>
                </GlassCard>
                <GlassCard padding={16} style={styles.statCard}>
                  <Ionicons name="speedometer" size={20} color="rgba(255,255,255,0.6)" />
                  <Text style={styles.statVal}>{windSpeed} km/h</Text>
                  <Text style={styles.statLabel}>{windDirection}</Text>
                </GlassCard>
                <GlassCard padding={16} style={styles.statCard}>
                  <Ionicons name="sunny" size={20} color="rgba(255,255,255,0.6)" />
                  <Text style={[styles.statVal, styles.uvVal]}>{uvIndex}</Text>
                  <Text style={styles.statLabel}>{uvLabel}</Text>
                </GlassCard>
                <GlassCard padding={16} style={styles.statCard}>
                  <Ionicons name="leaf" size={20} color="rgba(255,255,255,0.6)" />
                  <Text style={[styles.statVal, styles.aqVal]}>{airQuality}</Text>
                  <Text style={styles.statLabel}>{airQualityLabel}</Text>
                </GlassCard>
              </View>
            </>
          )}

          {activeTab === 'Precipitation' && (
            <GlassCard padding={20} style={styles.tabContent}>
              <View style={styles.bigStatRow}>
                <Ionicons name="rainy" size={48} color="#7EC8E3" />
                <View>
                  <Text style={styles.bigStatVal}>{precipitation}%</Text>
                  <Text style={styles.bigStatLabel}>Chance of rain</Text>
                </View>
              </View>
              {hourly.map((h, i) => (
                <View key={i} style={styles.precRow}>
                  <Text style={styles.precTime}>{h.time}</Text>
                  <View style={styles.precBar}>
                    <View
                      style={[
                        styles.precFill,
                        { width: `${Math.min((precipitation - i * 5), 100)}%` },
                      ]}
                    />
                  </View>
                  <Text style={styles.precPct}>{Math.max(precipitation - i * 5, 0)}%</Text>
                </View>
              ))}
            </GlassCard>
          )}

          {activeTab === 'Wind' && (
            <GlassCard padding={20} style={styles.tabContent}>
              <View style={styles.bigStatRow}>
                <Ionicons name="speedometer" size={48} color="#A0D2DB" />
                <View>
                  <Text style={styles.bigStatVal}>{windSpeed} km/h</Text>
                  <Text style={styles.bigStatLabel}>Direction: {windDirection}</Text>
                </View>
              </View>
              {hourly.map((h, i) => (
                <View key={i} style={styles.precRow}>
                  <Text style={styles.precTime}>{h.time}</Text>
                  <View style={styles.precBar}>
                    <View
                      style={[
                        styles.precFill,
                        { width: `${Math.min(windSpeed + i * 2, 100)}%`, backgroundColor: '#A0D2DB' },
                      ]}
                    />
                  </View>
                  <Text style={styles.precPct}>{windSpeed + i * 2} km/h</Text>
                </View>
              ))}
            </GlassCard>
          )}

          {activeTab === 'Air Quality' && (
            <GlassCard padding={20} style={styles.tabContent}>
              <View style={styles.bigStatRow}>
                <Ionicons name="leaf" size={48} color="#A8E6CF" />
                <View>
                  <Text style={[styles.bigStatVal, styles.aqVal]}>{airQuality}</Text>
                  <Text style={styles.bigStatLabel}>{airQualityLabel}</Text>
                </View>
              </View>
              <View style={styles.aqBar}>
                <LinearGradient
                  colors={['#00C853', '#FFEB3B', '#FF5722']}
                  style={styles.aqGrad}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                />
                <View style={[styles.aqIndicator, { left: `${Math.min(airQuality / 2, 98)}%` }]} />
              </View>
              <View style={styles.aqLabels}>
                <Text style={styles.aqLabelText}>Good</Text>
                <Text style={styles.aqLabelText}>Moderate</Text>
                <Text style={styles.aqLabelText}>Unhealthy</Text>
              </View>
            </GlassCard>
          )}

          {/* Hourly */}
          <Text style={styles.sectionTitle}>Hourly Forecast</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.hourlyScroll}>
            {hourly.map((item, i) => (
              <HourlyItem key={i} item={item} isNow={i === 0} />
            ))}
          </ScrollView>

          {/* Weekly */}
          <Text style={styles.sectionTitle}>Weekly Forecast</Text>
          <GlassCard padding={16} style={styles.weekCard}>
            {daily.map((item, i) => (
              <WeeklyItem key={i} item={item} />
            ))}
          </GlassCard>

          <View style={{ height: 40 }} />
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },
  safe: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 8,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  tabsScroll: { flexGrow: 0 },
  tabs: {
    paddingHorizontal: 20,
    paddingBottom: 8,
    gap: 8,
    flexDirection: 'row',
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  tabActive: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  tabText: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 13,
    fontWeight: '500',
  },
  tabTextActive: {
    color: '#fff',
    fontWeight: '700',
  },
  scroll: {
    paddingHorizontal: 20,
    paddingTop: 4,
  },
  mainRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  tempLabel: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 13,
    marginBottom: 4,
  },
  temp: {
    color: '#fff',
    fontSize: 56,
    fontWeight: '200',
    lineHeight: 64,
  },
  minMax: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 13,
    marginTop: 4,
  },
  chartCard: { marginBottom: 16 },
  statGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -4,
    marginBottom: 20,
  },
  statCard: {
    width: '47%',
    margin: 4,
    gap: 8,
  },
  statVal: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
  },
  statLabel: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 11,
  },
  uvVal: { color: '#FF8C42' },
  aqVal: { color: '#A8E6CF' },
  sectionTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },
  hourlyScroll: { marginBottom: 20 },
  weekCard: { marginBottom: 16 },
  tabContent: { marginBottom: 20 },
  bigStatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    marginBottom: 24,
  },
  bigStatVal: {
    color: '#fff',
    fontSize: 36,
    fontWeight: '700',
  },
  bigStatLabel: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 14,
    marginTop: 4,
  },
  precRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  precTime: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 12,
    width: 44,
  },
  precBar: {
    flex: 1,
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  precFill: {
    height: '100%',
    backgroundColor: '#7EC8E3',
    borderRadius: 3,
  },
  precPct: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12,
    width: 50,
    textAlign: 'right',
  },
  aqBar: {
    height: 12,
    borderRadius: 6,
    overflow: 'visible',
    marginBottom: 8,
    position: 'relative',
  },
  aqGrad: {
    height: '100%',
    borderRadius: 6,
  },
  aqIndicator: {
    position: 'absolute',
    top: -3,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: 'rgba(0,0,0,0.2)',
    marginLeft: -9,
  },
  aqLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  aqLabelText: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 11,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1B2B5E',
  },
  notFoundText: { color: '#fff', fontSize: 20, marginBottom: 12 },
  back: { color: '#4A90D9', fontSize: 16 },
});
