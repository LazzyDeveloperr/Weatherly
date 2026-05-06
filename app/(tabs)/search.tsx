import React, { useState, useMemo } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import WeatherIcon from '../../components/WeatherIcon';
import { CITIES_DATA } from '../../data/mockData';
import { useWeather } from '../../store/WeatherContext';
import { WeatherData } from '../../types/weather';

const GRADIENT: [string, string, ...string[]] = ['#1B2B5E', '#2E4A8E', '#3A6EA8'];

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const { state, dispatch } = useWeather();

  const results = useMemo(() => {
    if (!query.trim()) return CITIES_DATA;
    const q = query.toLowerCase();
    return CITIES_DATA.filter(
      d => d.city.name.toLowerCase().includes(q) || d.city.country.toLowerCase().includes(q),
    );
  }, [query]);

  const handleCityPress = (data: WeatherData) => {
    dispatch({ type: 'ADD_RECENT_SEARCH', query: data.city.name });
    router.push(`/city/${data.city.id}` as any);
  };

  const handleRecentPress = (name: string) => {
    const found = CITIES_DATA.find(d => d.city.name === name);
    if (found) handleCityPress(found);
  };

  return (
    <LinearGradient colors={GRADIENT} style={styles.bg}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safe}>
        <View style={styles.inner}>
          {/* Header */}
          <Text style={styles.heading}>Search</Text>

          {/* Search bar */}
          <View style={styles.searchWrap}>
            <Ionicons name="search" size={18} color="rgba(255,255,255,0.5)" style={styles.searchIcon} />
            <TextInput
              style={styles.input}
              placeholder="Search for city"
              placeholderTextColor="rgba(255,255,255,0.4)"
              value={query}
              onChangeText={setQuery}
              autoCapitalize="words"
              returnKeyType="search"
            />
            {query.length > 0 && (
              <TouchableOpacity onPress={() => setQuery('')} hitSlop={10}>
                <Ionicons name="close-circle" size={18} color="rgba(255,255,255,0.5)" />
              </TouchableOpacity>
            )}
          </View>

          {/* Recent searches */}
          {!query && state.recentSearches.length > 0 && (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Recent Searches</Text>
                <TouchableOpacity onPress={() => dispatch({ type: 'CLEAR_RECENT_SEARCHES' })}>
                  <Text style={styles.clearAll}>Clear all</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.chips}>
                {state.recentSearches.map((name, i) => (
                  <TouchableOpacity
                    key={i}
                    style={styles.chip}
                    onPress={() => handleRecentPress(name)}
                  >
                    <Text style={styles.chipText}>{name}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Suggestions label */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              {query ? `Results for "${query}"` : 'Suggestions'}
            </Text>
          </View>

          <FlatList
            data={results}
            keyExtractor={item => item.city.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 100 }}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.resultRow}
                onPress={() => handleCityPress(item)}
                activeOpacity={0.7}
              >
                <View style={styles.resultIcon}>
                  <Ionicons name="location-outline" size={18} color="rgba(255,255,255,0.7)" />
                </View>
                <View style={styles.resultInfo}>
                  <Text style={styles.resultName}>{item.city.name}</Text>
                  <Text style={styles.resultCountry}>{item.city.country}</Text>
                </View>
                <View style={styles.resultWeather}>
                  <Text style={styles.resultTemp}>{item.temperature}°</Text>
                  <WeatherIcon condition={item.condition} size={22} color="rgba(255,255,255,0.8)" />
                </View>
              </TouchableOpacity>
            )}
            ItemSeparatorComponent={() => <View style={styles.divider} />}
          />
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },
  safe: { flex: 1 },
  inner: { flex: 1, paddingHorizontal: 20 },
  heading: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
    marginTop: 12,
    marginBottom: 16,
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 20,
  },
  searchIcon: { marginRight: 8 },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#fff',
  },
  section: {
    marginBottom: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#fff',
  },
  clearAll: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.5)',
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  chipText: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 13,
    fontWeight: '500',
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    backgroundColor: 'rgba(255,255,255,0.08)',
    paddingHorizontal: 16,
    borderRadius: 14,
    gap: 12,
  },
  resultIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  resultInfo: { flex: 1 },
  resultName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 2,
  },
  resultCountry: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.5)',
  },
  resultWeather: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  resultTemp: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },
  divider: {
    height: 8,
  },
});
