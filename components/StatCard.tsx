import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import GlassCard from './GlassCard';

interface Props {
  label: string;
  value: string;
  unit?: string;
  sub?: string;
  subColor?: string;
}

export default function StatCard({ label, value, unit, sub, subColor }: Props) {
  return (
    <GlassCard padding={14} style={styles.card}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.row}>
        <Text style={styles.value}>{value}</Text>
        {unit && <Text style={styles.unit}>{unit}</Text>}
      </View>
      {sub && <Text style={[styles.sub, subColor ? { color: subColor } : null]}>{sub}</Text>}
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 4,
  },
  label: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12,
    marginBottom: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 2,
  },
  value: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
  },
  unit: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 13,
    marginBottom: 3,
  },
  sub: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 11,
    marginTop: 2,
  },
});
