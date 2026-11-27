import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { selectionYears, toppers } from '../data/courses';
import { colors } from '../theme';

export default function SelectionsCard() {
  const [exam, setExam] = useState<'JEE Main' | 'JEE Advanced'>('JEE Main');
  const [year, setYear] = useState('2026');

  return (
    <View>
      <View style={s.card}>
        <View style={s.toggle}>
          {(['JEE Main', 'JEE Advanced'] as const).map((e) => (
            <TouchableOpacity
              key={e}
              style={[s.toggleItem, exam === e && s.toggleActive]}
              onPress={() => setExam(e)}
            >
              <Text style={[s.toggleText, exam === e && { color: colors.primary }]}>{e}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={s.big}>2004</Text>
        <Text style={s.sub}>selections in {year}</Text>
        <Text style={s.small}>All ranks under AIR 25,000</Text>
        <View style={s.years}>
          {selectionYears.map((y) => (
            <TouchableOpacity
              key={y}
              style={[s.year, year === y && s.yearActive]}
              onPress={() => setYear(y)}
            >
              <Text style={[s.yearText, year === y && { color: colors.text, fontWeight: '700' }]}>
                {y}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <FlatList
        data={toppers}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(t) => t.id}
        style={{ marginTop: 14 }}
        ItemSeparatorComponent={() => <View style={{ width: 8 }} />}
        renderItem={({ item }) => (
          <View style={s.topper}>
            <Image source={item.image} style={s.tAvatar} />
            <View style={{ marginHorizontal: 12, flex: 1 }}>
              <Text style={s.tName}>{item.name}</Text>
              <Text style={s.tExam}>{item.exam}</Text>
            </View>
            <View style={s.air}>
              <Text style={s.airText}>{item.rank}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const s = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 16,
    backgroundColor: '#fff',
  },
  toggle: { flexDirection: 'row', backgroundColor: '#F0F0F0', borderRadius: 8, padding: 4 },
  toggleItem: { flex: 1, alignItems: 'center', paddingVertical: 12, borderRadius: 6 },
  toggleActive: { backgroundColor: colors.primaryLight },
  toggleText: { fontSize: 16, fontWeight: '700', color: '#666' },
  big: { fontSize: 52, fontWeight: '800', color: '#333', textAlign: 'center', marginTop: 16 },
  sub: { fontSize: 16, fontWeight: '600', color: colors.text, textAlign: 'center' },
  small: { fontSize: 13, color: colors.muted, textAlign: 'center', marginTop: 6 },
  years: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 16 },
  year: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.border,
  },
  yearActive: { backgroundColor: colors.primaryLight, borderColor: colors.primary },
  yearText: { fontSize: 13, color: '#555' },
  topper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 8,
    backgroundColor: '#fff',
    width: 300,
  },
  tAvatar: { width: 42, height: 42, borderRadius: 21 },
  tName: { fontSize: 14, fontWeight: '700', color: colors.text },
  tExam: { fontSize: 13, color: colors.muted },
  air: {
    backgroundColor: colors.primaryLight,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  airText: { color: colors.primary, fontWeight: '700', fontSize: 13 },
});
