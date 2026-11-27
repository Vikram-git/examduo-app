import React, { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Header from '../components/Header';
import BannerCarousel from '../components/BannerCarousel';
import CourseCard from '../components/CourseCard';
import SelectionsCard from '../components/SelectionsCard';
import { courses, filters } from '../data/courses';
import { colors } from '../theme';
import type { RootStackParamList } from '../navigation/RootNavigator';

const PRACTICE_URL = 'https://examduo.ai/cat/practice';

export default function HomeScreen() {
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [filter, setFilter] = useState('All');
  const openPractice = (title?: string) =>
    nav.navigate('Practice', { url: PRACTICE_URL, title });

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }} edges={['top']}>
      <ScrollView
        contentContainerStyle={{ padding: 16, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        <Header />
        <View style={{ marginTop: 20 }}>
          <BannerCarousel onEnroll={() => openPractice('UTS-I Ultimate Test Series')} />
        </View>

        <Text style={s.section}>Recommended for you</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16 }}>
          {filters.map((f) => (
            <TouchableOpacity
              key={f}
              onPress={() => setFilter(f)}
              style={[s.chip, filter === f && s.chipActive]}
            >
              <Text style={[s.chipText, filter === f && { color: colors.primary }]}>{f}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        {courses.map((c) => (
          <CourseCard key={c.id} course={c} onEnroll={() => openPractice(c.title)} />
        ))}

        <Text style={[s.section, { marginTop: 28 }]}>Our selections</Text>
        <SelectionsCard />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  section: { fontSize: 20, fontWeight: '700', color: colors.text, marginTop: 24, marginBottom: 16 },
  chip: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 12,
  },
  chipActive: { backgroundColor: colors.primaryLight, borderColor: colors.primary },
  chipText: { fontSize: 16, fontWeight: '600', color: '#444' },
});
