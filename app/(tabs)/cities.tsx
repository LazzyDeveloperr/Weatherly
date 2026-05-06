import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert, StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import CityCard from '../../components/CityCard';
import { CITIES_DATA } from '../../data/mockData';
import { useWeather } from '../../store/WeatherContext';
import { getCityById } from '../../data/mockData';

export default function CitiesScreen() {
  const { state, dispatch } = useWeather();

  const cities = state.myCities
    .map(id => getCityById(id))
    .filter(Boolean) as NonNullable<ReturnType<typeof getCityById>>[];

  const handleMenu = (cityId: string, cityName: string) => {
    Alert.alert(cityName, 'Choose an action', [
      {
        text: 'View Details',
        onPress: () => router.push(`/city/${cityId}` as any),
      },
      {
        text: 'Add to Favorites',
        onPress: () => dispatch({ type: 'ADD_FAVORITE', cityId }),
      },
      {
        text: 'Remove City',
        style: 'destructive',
        onPress: () => dispatch({ type: 'REMOVE_CITY', cityId }),
      },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleAdd = () => {
    router.push('/(tabs)/search' as any);
  };

  return (
    <LinearGradient colors={['#0F1D3A', '#1B2B5E', '#2E4A8E']} style={styles.bg}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safe}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>My Cities</Text>
          <TouchableOpacity style={styles.addBtn} onPress={handleAdd}>
            <Ionicons name="add" size={22} color="#fff" />
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scroll}
        >
          {cities.length === 0 ? (
            <View style={styles.empty}>
              <Ionicons name="earth-outline" size={64} color="rgba(255,255,255,0.3)" />
              <Text style={styles.emptyText}>No cities added yet</Text>
              <Text style={styles.emptySubtext}>Tap + to search and add cities</Text>
            </View>
          ) : (
            cities.map(data => (
              <CityCard
                key={data.city.id}
                data={data}
                onMenuPress={() => handleMenu(data.city.id, data.city.name)}
              />
            ))
          )}
          <View style={{ height: 100 }} />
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
  },
  addBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    paddingHorizontal: 20,
  },
  empty: {
    alignItems: 'center',
    paddingTop: 100,
    gap: 12,
  },
  emptyText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 18,
    fontWeight: '600',
  },
  emptySubtext: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 14,
  },
});
