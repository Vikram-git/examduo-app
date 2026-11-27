import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';

type Course = {
  id: string;
  title: string;
  dates: string;
  price: string;
  mrp: string;
  off: string;
  image: any;
};

export default function CourseCard({
  course,
  onEnroll,
}: {
  course: Course;
  onEnroll: () => void;
}) {
  return (
    <View style={s.card}>
      <Image source={course.image} style={s.img} />
      <View style={s.body}>
        <Text style={s.title} numberOfLines={1}>
          {course.title}
        </Text>
        <View style={s.row}>
          <Ionicons name="calendar-outline" size={14} color={colors.muted} />
          <Text style={s.dates}> {course.dates}</Text>
        </View>
        <View style={s.priceRow}>
          <View style={s.priceWrap}>
            <Text style={s.price}>{course.price}</Text>
            <Text style={s.mrp}>{course.mrp}</Text>
            <View style={s.off}>
              <Text style={s.offText}>{course.off}</Text>
            </View>
          </View>
          <TouchableOpacity style={s.btn} onPress={onEnroll} activeOpacity={0.85}>
            <Text style={s.btnText}>Enroll</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  img: { width: 86, height: 86, borderRadius: 14 },
  body: { flex: 1, marginLeft: 14 },
  row: { flexDirection: 'row', alignItems: 'center' },
  title: { fontSize: 16, fontWeight: '700', color: colors.text, marginBottom: 4 },
  dates: { fontSize: 13, color: colors.muted },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    justifyContent: 'space-between',
    gap: 8,
  },
  priceWrap: { flexDirection: 'row', alignItems: 'center', flexShrink: 1, flexWrap: 'wrap', gap: 4 },
  price: { fontSize: 16, fontWeight: '700', color: colors.text },
  mrp: { fontSize: 12, color: colors.muted, textDecorationLine: 'line-through' },
  off: {
    backgroundColor: colors.offBg,
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  offText: { color: colors.offText, fontSize: 12, fontWeight: '600' },
  btn: {
    backgroundColor: colors.primary,
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderBottomWidth: 3,
    borderBottomColor: '#0F7FBF',
  },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 13 },
});
