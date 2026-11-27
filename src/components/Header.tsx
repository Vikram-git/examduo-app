import React from 'react';
import { View, Text, Image, StyleSheet, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';

export default function Header() {
  return (
    <View>
      <View style={s.row}>
        <Image source={require('../../assets/avatar.png')} style={s.avatar} />
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={s.hi}>Hi, Harsh</Text>
          <View style={s.row}>
            <Text style={s.target}>JEE Main · Target 2027 </Text>
            <Ionicons name="chevron-down" size={14} color={colors.primary} />
          </View>
        </View>
        <Ionicons name="cart-outline" size={24} color={colors.text} style={{ marginRight: 20 }} />
        <View>
          <Ionicons name="notifications-outline" size={24} color={colors.text} />
          <View style={s.badge} />
        </View>
      </View>
      <View style={s.search}>
        <Ionicons name="search-outline" size={18} color={colors.muted} />
        <TextInput
          placeholder="Search courses, test series"
          placeholderTextColor={colors.muted}
          style={s.input}
        />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 48, height: 48, borderRadius: 24 },
  hi: { fontSize: 17, fontWeight: '700', color: colors.text },
  target: { fontSize: 14, fontWeight: '600', color: colors.primary },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E53935',
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.searchBg,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    height: 46,
    marginTop: 18,
  },
  input: { flex: 1, marginLeft: 10, fontSize: 16, color: colors.text },
});
