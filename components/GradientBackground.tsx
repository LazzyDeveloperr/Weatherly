import React from 'react';
import { StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Props {
  colors?: string[];
  children: React.ReactNode;
  safeArea?: boolean;
}

const DEFAULT_COLORS = ['#1B2B5E', '#2E4A8E', '#3A6EA8'];

export default function GradientBackground({ colors = DEFAULT_COLORS, children, safeArea = true }: Props) {
  const content = safeArea ? (
    <SafeAreaView style={styles.safe}>{children}</SafeAreaView>
  ) : (
    children
  );

  return (
    <LinearGradient colors={colors as [string, string, ...string[]]} style={styles.gradient}>
      {content}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  safe: { flex: 1 },
});
