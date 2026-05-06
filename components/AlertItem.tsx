import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { WeatherAlert } from '../types/weather';

interface Props {
  alert: WeatherAlert;
}

const SEVERITY_CONFIG = {
  warning: { bg: 'rgba(255,165,0,0.15)', border: 'rgba(255,165,0,0.4)', icon: 'warning', color: '#FF8C42' },
  danger: { bg: 'rgba(255,59,48,0.15)', border: 'rgba(255,59,48,0.4)', icon: 'flame', color: '#FF3B30' },
  info: { bg: 'rgba(255,214,10,0.15)', border: 'rgba(255,214,10,0.4)', icon: 'wind', color: '#FFD60A' },
};

export default function AlertItem({ alert }: Props) {
  const config = SEVERITY_CONFIG[alert.severity];

  return (
    <View style={[styles.card, { backgroundColor: config.bg, borderColor: config.border }]}>
      <View style={[styles.iconWrap, { backgroundColor: config.color }]}>
        <Ionicons name={config.icon as any} size={18} color="#fff" />
      </View>
      <View style={styles.body}>
        <Text style={styles.title}>{alert.title}</Text>
        <Text style={styles.location}>{alert.city}, {alert.country}</Text>
        <Text style={styles.desc}>{alert.description}</Text>
        <Text style={styles.time}>{alert.date} • {alert.time}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    marginBottom: 12,
    gap: 12,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  body: { flex: 1 },
  title: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 2,
  },
  location: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12,
    marginBottom: 4,
  },
  desc: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 6,
  },
  time: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 11,
  },
});
