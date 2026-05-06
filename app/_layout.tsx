import "../global.css";
import { Stack } from "expo-router";
import { WeatherProvider } from "../store/WeatherContext";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <WeatherProvider>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="city/[id]"
          options={{ animation: 'slide_from_right' }}
        />
        <Stack.Screen
          name="alerts"
          options={{ animation: 'slide_from_bottom' }}
        />
        <Stack.Screen
          name="map"
          options={{ animation: 'slide_from_bottom' }}
        />
      </Stack>
    </WeatherProvider>
  );
}
