import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute } from '@react-navigation/native';
import { colors } from '../theme';

export default function PlaceholderScreen() {
  const route = useRoute();

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.center}>
        <Text style={s.title}>{route.name}</Text>
        <Text style={s.sub}>Coming soon</Text>
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 80 },
  title: { fontSize: 22, fontWeight: '700', color: colors.text },
  sub: { marginTop: 8, fontSize: 15, color: colors.muted },
});
