import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, StatusBar, Dimensions, ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import WeatherIcon from '../components/WeatherIcon';
import { CITIES_DATA } from '../data/mockData';
import { WeatherData } from '../types/weather';

const { width: W, height: H } = Dimensions.get('window');

// Normalized map positions for each city (percentage of map width/height)
const MAP_POSITIONS: Record<string, { x: number; y: number }> = {
  'new-york':      { x: 0.30, y: 0.42 },
  'london':        { x: 0.47, y: 0.28 },
  'toronto':       { x: 0.28, y: 0.36 },
  'chicago':       { x: 0.24, y: 0.38 },
  'miami':         { x: 0.27, y: 0.54 },
  'paris':         { x: 0.49, y: 0.30 },
  'rome':          { x: 0.52, y: 0.35 },
  'barcelona':     { x: 0.47, y: 0.34 },
  'dubai':         { x: 0.62, y: 0.44 },
  'tokyo':         { x: 0.82, y: 0.38 },
  'sydney':        { x: 0.85, y: 0.70 },
  'san-francisco': { x: 0.08, y: 0.42 },
  'los-angeles':   { x: 0.09, y: 0.46 },
};

const MAP_W = W;
const MAP_H = H * 0.65;

const VISIBLE_CITIES = ['new-york', 'toronto', 'chicago', 'miami'];

export default function MapScreen() {
  const [selected, setSelected] = useState<WeatherData | null>(CITIES_DATA[0]);

  const visibleCities = CITIES_DATA.filter(d => VISIBLE_CITIES.includes(d.city.id));

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Map background */}
      <View style={styles.mapContainer}>
        <LinearGradient
          colors={['#B8D4E8', '#A0C4DC', '#88B4D0']}
          style={styles.mapBg}
        >
          {/* Simplified land masses */}
          <View style={styles.landNA} />
          <View style={styles.landSA} />
          <View style={styles.landEU} />
          <View style={styles.ocean} />

          {/* City weather bubbles */}
          {visibleCities.map(cityData => {
            const pos = MAP_POSITIONS[cityData.city.id];
            if (!pos) return null;
            const isSelected = selected?.city.id === cityData.city.id;

            return (
              <TouchableOpacity
                key={cityData.city.id}
                style={[
                  styles.bubble,
                  {
                    left: pos.x * MAP_W - 36,
                    top: pos.y * MAP_H - 22,
                  },
                  isSelected && styles.bubbleSelected,
                ]}
                onPress={() => setSelected(cityData)}
                activeOpacity={0.8}
              >
                <WeatherIcon condition={cityData.condition} size={16} color={isSelected ? '#fff' : '#333'} />
                <Text style={[styles.bubbleCity, isSelected && styles.bubbleCitySelected]}>
                  {cityData.city.name}
                </Text>
                <Text style={[styles.bubbleTemp, isSelected && styles.bubbleTempSelected]}>
                  {cityData.temperature}°
                </Text>
              </TouchableOpacity>
            );
          })}
        </LinearGradient>

        {/* Search bar overlay */}
        <SafeAreaView style={styles.safeOverlay} edges={['top']}>
          <View style={styles.searchBar}>
            <TouchableOpacity onPress={() => router.back()} hitSlop={10}>
              <Ionicons name="arrow-back" size={20} color="#555" />
            </TouchableOpacity>
            <Ionicons name="search" size={16} color="#aaa" style={{ marginLeft: 10 }} />
            <Text style={styles.searchPlaceholder}>Search on map</Text>
          </View>
        </SafeAreaView>
      </View>

      {/* Bottom sheet */}
      {selected && (
        <View style={styles.sheet}>
          <View style={styles.sheetHandle} />
          <View style={styles.sheetContent}>
            <View style={styles.sheetLeft}>
              <Text style={styles.sheetCity}>{selected.city.name}, {selected.city.country}</Text>
              <Text style={styles.sheetTemp}>{selected.temperature}°</Text>
              <Text style={styles.sheetCond}>{selected.condition}</Text>
            </View>
            <View style={styles.sheetRight}>
              <WeatherIcon condition={selected.condition} size={48} color="#4A90D9" />
              <TouchableOpacity
                style={styles.checkBtn}
                onPress={() => router.push(`/city/${selected.city.id}` as any)}
              >
                <Ionicons name="checkmark" size={18} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Other cities list */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.cityScroll}>
            {CITIES_DATA.slice(0, 6).map(d => (
              <TouchableOpacity
                key={d.city.id}
                style={[styles.miniCard, selected.city.id === d.city.id && styles.miniCardActive]}
                onPress={() => setSelected(d)}
              >
                <WeatherIcon condition={d.condition} size={18} color={selected.city.id === d.city.id ? '#fff' : '#555'} />
                <Text style={[styles.miniCity, selected.city.id === d.city.id && styles.miniCityActive]}>
                  {d.city.name}
                </Text>
                <Text style={[styles.miniTemp, selected.city.id === d.city.id && styles.miniTempActive]}>
                  {d.temperature}°
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  mapContainer: { height: MAP_H, overflow: 'hidden' },
  mapBg: { flex: 1, position: 'relative' },
  landNA: {
    position: 'absolute',
    left: '5%',
    top: '15%',
    width: '28%',
    height: '65%',
    backgroundColor: '#C8D8B0',
    borderRadius: 20,
    opacity: 0.8,
  },
  landSA: {
    position: 'absolute',
    left: '18%',
    top: '55%',
    width: '16%',
    height: '40%',
    backgroundColor: '#C8D8B0',
    borderRadius: 20,
    opacity: 0.8,
  },
  landEU: {
    position: 'absolute',
    left: '44%',
    top: '12%',
    width: '22%',
    height: '50%',
    backgroundColor: '#C8D8B0',
    borderRadius: 20,
    opacity: 0.8,
  },
  ocean: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'transparent',
  },
  safeOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    marginHorizontal: 20,
    marginTop: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  searchPlaceholder: {
    color: '#aaa',
    fontSize: 14,
    marginLeft: 8,
    flex: 1,
  },
  bubble: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 6,
    gap: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  bubbleSelected: {
    backgroundColor: '#1B2B8A',
  },
  bubbleCity: {
    fontSize: 11,
    fontWeight: '600',
    color: '#333',
  },
  bubbleCitySelected: { color: '#fff' },
  bubbleTemp: {
    fontSize: 13,
    fontWeight: '700',
    color: '#111',
  },
  bubbleTempSelected: { color: '#fff' },
  sheet: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -24,
    paddingTop: 12,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 10,
  },
  sheetHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#E0E0E0',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 16,
  },
  sheetContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sheetLeft: {},
  sheetCity: {
    color: '#333',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
  },
  sheetTemp: {
    color: '#111',
    fontSize: 36,
    fontWeight: '700',
  },
  sheetCond: {
    color: '#888',
    fontSize: 14,
    textTransform: 'capitalize',
  },
  sheetRight: {
    alignItems: 'center',
    gap: 10,
  },
  checkBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#1B2B8A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cityScroll: { marginHorizontal: -4 },
  miniCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#F5F7FB',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginHorizontal: 4,
  },
  miniCardActive: {
    backgroundColor: '#1B2B8A',
  },
  miniCity: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
  miniCityActive: { color: '#fff' },
  miniTemp: {
    fontSize: 13,
    fontWeight: '700',
    color: '#111',
  },
  miniTempActive: { color: '#fff' },
});
