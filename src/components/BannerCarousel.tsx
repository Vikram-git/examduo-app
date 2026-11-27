import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { banners } from '../data/courses';
import { colors } from '../theme';

type Props = { onEnroll: () => void };

export default function BannerCarousel({ onEnroll }: Props) {
  const { width } = useWindowDimensions();
  const cardW = width - 32;
  const [index, setIndex] = useState(0);

  return (
    <View>
      <FlatList
        data={banners}
        horizontal
        pagingEnabled={false}
        snapToInterval={cardW + 12}
        decelerationRate="fast"
        showsHorizontalScrollIndicator={false}
        keyExtractor={(b) => b.id}
        onMomentumScrollEnd={(e) =>
          setIndex(Math.round(e.nativeEvent.contentOffset.x / (cardW + 12)))
        }
        ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
        renderItem={({ item }) => (
          <LinearGradient
            colors={['#0A6CB5', '#0A9DE4']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[s.card, { width: cardW }]}
          >
            <Text style={s.tag}>{item.tag}</Text>
            <Text style={s.title}>{item.title}</Text>
            <Text style={s.price}>{item.price}</Text>
            <Text style={s.date}>{item.date}</Text>
            <TouchableOpacity style={s.btn} onPress={onEnroll} activeOpacity={0.85}>
              <Text style={s.btnText}>Enroll</Text>
            </TouchableOpacity>
            <Image
              source={require('../../assets/banner-student.png')}
              style={s.img}
              resizeMode="contain"
            />
          </LinearGradient>
        )}
      />
      <View style={s.dots}>
        {banners.map((b, i) => (
          <View key={b.id} style={[s.dot, i === index && s.dotActive]} />
        ))}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  card: { height: 238, borderRadius: 12, padding: 20, overflow: 'hidden' },
  tag: { color: '#fff', fontSize: 13, marginTop: 4, maxWidth: '62%' },
  title: { color: '#fff', fontSize: 20, fontWeight: '700', marginTop: 10, maxWidth: '62%' },
  price: { color: '#fff', fontSize: 22, fontWeight: '700', marginTop: 22 },
  date: { color: '#fff', fontSize: 13, marginTop: 2 },
  btn: {
    position: 'absolute',
    left: 20,
    bottom: 20,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 9,
  },
  btnText: { color: colors.primary, fontWeight: '700', fontSize: 16 },
  img: { position: 'absolute', right: -8, bottom: -4, width: 150, height: 170 },
  dots: { flexDirection: 'row', justifyContent: 'center', marginTop: 12 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#D9D9D9', marginHorizontal: 3 },
  dotActive: { width: 18, backgroundColor: colors.primary },
});
