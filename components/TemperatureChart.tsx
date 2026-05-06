import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Svg, { Polyline, Circle, Defs, LinearGradient, Stop, Path } from 'react-native-svg';
import { HourlyForecast } from '../types/weather';

interface Props {
  data: HourlyForecast[];
}

const { width: SCREEN_W } = Dimensions.get('window');
const CHART_W = SCREEN_W - 64;
const CHART_H = 80;
const PAD = 10;

export default function TemperatureChart({ data }: Props) {
  const temps = data.map(d => d.temp);
  const min = Math.min(...temps) - 2;
  const max = Math.max(...temps) + 2;
  const range = max - min;

  const points = data.map((d, i) => {
    const x = PAD + (i / (data.length - 1)) * (CHART_W - PAD * 2);
    const y = CHART_H - PAD - ((d.temp - min) / range) * (CHART_H - PAD * 2);
    return { x, y, temp: d.temp, time: d.time };
  });

  const polylinePoints = points.map(p => `${p.x},${p.y}`).join(' ');

  const areaPath = [
    `M ${points[0].x} ${CHART_H}`,
    ...points.map(p => `L ${p.x} ${p.y}`),
    `L ${points[points.length - 1].x} ${CHART_H}`,
    'Z',
  ].join(' ');

  return (
    <View>
      <Svg width={CHART_W} height={CHART_H + 20}>
        <Defs>
          <LinearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="rgba(255,255,255,0.3)" />
            <Stop offset="1" stopColor="rgba(255,255,255,0)" />
          </LinearGradient>
        </Defs>
        <Path d={areaPath} fill="url(#areaGrad)" />
        <Polyline
          points={polylinePoints}
          fill="none"
          stroke="rgba(255,255,255,0.8)"
          strokeWidth={2}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {points.map((p, i) => (
          <Circle key={i} cx={p.x} cy={p.y} r={3} fill="#fff" />
        ))}
      </Svg>
      <View style={[styles.labels, { width: CHART_W }]}>
        {points.filter((_, i) => i % 2 === 0).map((p, i) => (
          <Text key={i} style={styles.label}>{p.time}</Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  labels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: PAD,
  },
  label: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 10,
  },
});
