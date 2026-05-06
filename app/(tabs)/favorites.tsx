import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert, StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import FavoriteCityCard from '../../components/FavoriteCityCard';
import { getCityById } from '../../data/mockData';
import { useWeather } from '../../store/WeatherContext';

export default function FavoritesScreen() {
  const { state, dispatch } = useWeather();

  const favorites = state.favorites
    .map(id => getCityById(id))
    .filter(Boolean) as NonNullable<ReturnType<typeof getCityById>>[];

  const handleMenu = (cityId: string, cityName: string) => {
    Alert.alert(cityName, 'Choose an action', [
      {
        text: 'Add to My Cities',
        onPress: () => dispatch({ type: 'ADD_CITY', cityId }),
      },
      {
        text: 'Remove from Favorites',
        style: 'destructive',
        onPress: () => dispatch({ type: 'REMOVE_FAVORITE', cityId }),
      },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const pairs = [];
  for (let i = 0; i < favorites.length - 1; i += 2) {
    pairs.push([favorites[i], favorites[i + 1]]);
  }
  const lastSingle = favorites.length % 2 !== 0 ? favorites[favorites.length - 1] : null;

  return (
    <LinearGradient colors={['#0F1D3A', '#1B2B5E', '#2E4A8E']} style={styles.bg}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safe}>
        <View style={styles.header}>
          <Text style={styles.title}>Favorites</Text>
          <TouchableOpacity>
            <Text style={styles.edit}>Edit</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scroll}
        >
          {favorites.length === 0 ? (
            <View style={styles.empty}>
              <Text style={styles.emptyText}>No favorites yet</Text>
              <Text style={styles.emptySubtext}>Add cities from the search or detail screens</Text>
            </View>
          ) : (
            <>
              {pairs.map((pair, i) => (
                <View key={i} style={styles.row}>
                  <FavoriteCityCard
                    data={pair[0]}
                    onMenuPress={() => handleMenu(pair[0].city.id, pair[0].city.name)}
                  />
                  <FavoriteCityCard
                    data={pair[1]}
                    onMenuPress={() => handleMenu(pair[1].city.id, pair[1].city.name)}
                  />
                </View>
              ))}
              {lastSingle && (
                <FavoriteCityCard
                  data={lastSingle}
                  fullWidth
                  onMenuPress={() => handleMenu(lastSingle.city.id, lastSingle.city.name)}
                />
              )}
            </>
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
  edit: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 15,
    fontWeight: '500',
  },
  scroll: {
    paddingHorizontal: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 12,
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
    textAlign: 'center',
  },
});
