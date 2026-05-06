import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Switch, StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useWeather } from '../../store/WeatherContext';

interface RowProps {
  label: string;
  value?: string;
  toggle?: boolean;
  toggleValue?: boolean;
  onToggle?: (val: boolean) => void;
  onPress?: () => void;
  icon?: React.ReactNode;
  last?: boolean;
}

function SettingRow({ label, value, toggle, toggleValue, onToggle, onPress, last }: RowProps) {
  return (
    <TouchableOpacity
      style={[styles.row, !last && styles.rowBorder]}
      onPress={onPress}
      activeOpacity={toggle ? 1 : 0.6}
    >
      <Text style={styles.rowLabel}>{label}</Text>
      {toggle ? (
        <Switch
          value={toggleValue}
          onValueChange={onToggle}
          trackColor={{ false: 'rgba(255,255,255,0.15)', true: '#4CAF50' }}
          thumbColor="#fff"
        />
      ) : (
        <View style={styles.rowRight}>
          {value && <Text style={styles.rowValue}>{value}</Text>}
          <Ionicons name="chevron-forward" size={16} color="rgba(255,255,255,0.4)" />
        </View>
      )}
    </TouchableOpacity>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionCard}>{children}</View>
    </View>
  );
}

export default function SettingsScreen() {
  const { state, dispatch } = useWeather();
  const { settings } = state;

  const update = (patch: Parameters<typeof dispatch>[0] extends { settings: infer S } ? Partial<S> : any) => {
    dispatch({ type: 'UPDATE_SETTINGS', settings: patch });
  };

  return (
    <LinearGradient colors={['#0F1D3A', '#1B2B5E', '#2E4A8E']} style={styles.bg}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safe}>
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
        </View>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

          <Section title="Preferences">
            <SettingRow
              label="Units"
              value={settings.temperatureUnit === 'celsius' ? '°C' : '°F'}
              onPress={() => update({
                temperatureUnit: settings.temperatureUnit === 'celsius' ? 'fahrenheit' : 'celsius',
              })}
            />
            <SettingRow
              label="Temperature Unit"
              value={settings.temperatureUnit === 'celsius' ? 'Celsius (°C)' : 'Fahrenheit (°F)'}
              onPress={() => update({
                temperatureUnit: settings.temperatureUnit === 'celsius' ? 'fahrenheit' : 'celsius',
              })}
            />
            <SettingRow
              label="Wind Speed Unit"
              value={settings.windSpeedUnit === 'kmh' ? 'km/h' : 'mph'}
              onPress={() => update({
                windSpeedUnit: settings.windSpeedUnit === 'kmh' ? 'mph' : 'kmh',
              })}
            />
            <SettingRow
              label="Notifications"
              toggle
              toggleValue={settings.notifications}
              onToggle={val => update({ notifications: val })}
            />
            <SettingRow
              label="Weather Alerts"
              toggle
              toggleValue={settings.weatherAlerts}
              onToggle={val => update({ weatherAlerts: val })}
              last
            />
          </Section>

          <Section title="Appearance">
            <SettingRow
              label="Theme Mode"
              value={settings.themeMode.charAt(0).toUpperCase() + settings.themeMode.slice(1)}
              onPress={() => {
                const modes = ['light', 'dark', 'auto'] as const;
                const idx = modes.indexOf(settings.themeMode);
                update({ themeMode: modes[(idx + 1) % modes.length] });
              }}
            />
            <SettingRow
              label="Background Effects"
              toggle
              toggleValue={settings.backgroundEffects}
              onToggle={val => update({ backgroundEffects: val })}
              last
            />
          </Section>

          <Section title="More">
            <SettingRow label="View Onboarding" onPress={() => router.push('/onboarding' as any)} />
            <SettingRow label="Privacy Policy" onPress={() => {}} />
            <SettingRow label="About Weatherly" value="v1.0.0" onPress={() => {}} last />
          </Section>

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
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
  },
  scroll: {
    paddingHorizontal: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 8,
    marginLeft: 4,
  },
  sectionCard: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.07)',
  },
  rowLabel: {
    color: '#fff',
    fontSize: 15,
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  rowValue: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 14,
  },
});
