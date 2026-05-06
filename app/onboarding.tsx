import React, { useRef, useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Dimensions, FlatList, Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useWeather } from '../store/WeatherContext';

const { width: W } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    title: 'Real-time\nWeather Insights',
    body: 'Accurate updates and forecasts right at your fingertips.',
    icon: 'partly-sunny' as const,
    colors: ['#1B2B5E', '#2E4A8E', '#3A6EA8'] as [string, string, string],
  },
  {
    id: '2',
    title: 'Plan Your Day\nSmarter',
    body: 'Hourly and weekly forecasts to keep you one step ahead.',
    icon: 'calendar' as const,
    colors: ['#2C3E50', '#3498DB', '#4FACFE'] as [string, string, string],
  },
  {
    id: '3',
    title: 'Track Multiple\nCities',
    body: 'Add your favorite cities and monitor weather worldwide.',
    icon: 'earth' as const,
    colors: ['#1a6b3c', '#27AE60', '#56CCF2'] as [string, string, string],
  },
  {
    id: '4',
    title: 'Get Instant\nAlerts',
    body: 'Receive timely weather warnings and alerts for your safety.',
    icon: 'notifications' as const,
    colors: ['#7B2D8B', '#9B59B6', '#D980FA'] as [string, string, string],
  },
];

export default function OnboardingScreen() {
  const { dispatch } = useWeather();
  const [current, setCurrent] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const handleNext = () => {
    if (current < SLIDES.length - 1) {
      flatListRef.current?.scrollToIndex({ index: current + 1, animated: true });
      setCurrent(current + 1);
    } else {
      finish();
    }
  };

  const handleSkip = () => finish();

  const finish = () => {
    dispatch({ type: 'SET_ONBOARDED' });
    router.replace('/(tabs)' as any);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <FlatList
        ref={flatListRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={item => item.id}
        onMomentumScrollEnd={e => {
          const idx = Math.round(e.nativeEvent.contentOffset.x / W);
          setCurrent(idx);
        }}
        renderItem={({ item }) => (
          <LinearGradient colors={item.colors} style={styles.slide}>
            <TouchableOpacity style={styles.skip} onPress={handleSkip}>
              <Text style={styles.skipText}>Skip</Text>
            </TouchableOpacity>
            <View style={styles.iconWrap}>
              <Ionicons name={item.icon} size={80} color="#FFD700" />
            </View>
            <View style={styles.card}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.body}>{item.body}</Text>
            </View>
          </LinearGradient>
        )}
      />
      <View style={styles.footer}>
        <View style={styles.dots}>
          {SLIDES.map((_, i) => (
            <View
              key={i}
              style={[styles.dot, i === current && styles.dotActive]}
            />
          ))}
        </View>
        <TouchableOpacity style={styles.btn} onPress={handleNext}>
          <LinearGradient
            colors={['#FF8C42', '#FF6B35']}
            style={styles.btnGrad}
          >
            <Ionicons
              name={current === SLIDES.length - 1 ? 'checkmark' : 'arrow-forward'}
              size={24}
              color="#fff"
            />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  slide: {
    width: W,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingTop: 60,
    paddingBottom: 160,
  },
  skip: {
    position: 'absolute',
    top: 56,
    right: 28,
  },
  skipText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 15,
    fontWeight: '500',
  },
  iconWrap: {
    marginBottom: 40,
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    padding: 28,
    width: '100%',
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 12,
    lineHeight: 36,
  },
  body: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 15,
    lineHeight: 22,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 140,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingBottom: 40,
    backgroundColor: 'transparent',
  },
  dots: {
    flex: 1,
    flexDirection: 'row',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  dotActive: {
    backgroundColor: '#fff',
    width: 24,
  },
  btn: {
    shadowColor: '#FF6B35',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  btnGrad: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
