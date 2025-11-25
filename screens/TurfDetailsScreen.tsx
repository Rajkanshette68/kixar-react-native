import { useLayoutEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  Linking,
  Alert,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Section from '../components/Section';
import Collapsible from '../components/Collapsible';
import RatingStars from '../components/RatingStars';
import AmenityTag from '../components/AmenityTag';
import StickyBookingBar from '../components/StickyBookingBar';
import turf from '../data/turf.json';
import { useNavigation } from '@react-navigation/native';

export default function TurfDetailsScreen() {
  const navigation = useNavigation<any>();
  const [activeTab, setActiveTab] = useState<'about' | 'policies'>('about');

  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
  }, [navigation]);

  const onCall = () => {
    Linking.openURL(`tel:${turf.phone}`).catch(() =>
      Alert.alert('Cannot place call on this device')
    );
  };

  const onDirections = () => {
    const query = encodeURIComponent(turf.address);
    Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${query}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>

        {/* ✅ Football Banner */}
        <View style={styles.banner}>
        <Image
  source={{
    uri: 'https://images.pexels.com/photos/114296/pexels-photo-114296.jpeg?auto=compress&cs=tinysrgb&w=1200',
  }}
  style={styles.bannerImg}
  resizeMode="cover"
/>






          <View style={styles.bannerOverlay} />

          {/* ✅ Top Icons */}
          <View style={styles.topIcons}>
            <TouchableOpacity
              style={styles.iconCircle}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="arrow-back" size={18} color="#111" />
            </TouchableOpacity>

            <View style={{ flexDirection: 'row' }}>
              <TouchableOpacity style={styles.iconCircle}>
                <Ionicons name="heart-outline" size={18} color="#111" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.iconCircle}>
                <Ionicons name="share-social-outline" size={18} color="#111" />
              </TouchableOpacity>
            </View>
          </View>

          {/* ✅ Dots */}
          <View style={styles.dotsRow}>
            <View style={[styles.dot, styles.dotActive]} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
        </View>

        {/* ✅ Card Body */}
        <View style={styles.card}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <View style={{ flex: 1 }}>
              <Text style={styles.turfName}>{turf.name}</Text>
              <Text style={styles.addressLine}>{turf.address}</Text>
            </View>

            <View style={styles.ratingPill}>
              <Text style={styles.ratingValue}>{turf.rating}</Text>
              <Ionicons name="star" size={14} color="#FACC15" />
            </View>
          </View>

          {/* ✅ Buttons */}
          <View style={styles.buttonRow}>
            <Pressable onPress={onDirections} style={styles.outlineBtn}>
              <Text style={styles.outlineText}>Get Direction</Text>
              <Ionicons
                name="navigate-outline"
                size={16}
                color="#111"
                style={{ marginLeft: 6 }}
              />
            </Pressable>

            <Pressable onPress={onCall} style={styles.iconCircle}>
              <Ionicons name="call" size={18} color="#111" />
            </Pressable>
          </View>

          {/* ✅ Tabs */}
          <View style={styles.tabsRow}>
            <Pressable
              style={[styles.tab, activeTab === 'about' && styles.tabActive]}
              onPress={() => setActiveTab('about')}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === 'about' && styles.tabTextActive,
                ]}
              >
                About
              </Text>
            </Pressable>

            <Pressable
              style={[styles.tab, activeTab === 'policies' && styles.tabActive]}
              onPress={() => setActiveTab('policies')}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === 'policies' && styles.tabTextActive,
                ]}
              >
                Policies
              </Text>
            </Pressable>
          </View>

          {activeTab === 'about' && (
            <Text style={styles.aboutText}>{turf.about}</Text>
          )}
        </View>

        {/* ✅ Timings */}
        <Section title="Timings Information">
          <Collapsible title="Today">
            <View style={styles.timingBox}>
              <Text style={styles.timingText}>
                {turf.timings.open} - {turf.timings.close}
              </Text>
              <Text style={styles.timingNote}>{turf.timings.note}</Text>
            </View>
          </Collapsible>
        </Section>

        {/* ✅ Facilities */}
        <Section title="Facilities">
          <View style={styles.wrapRow}>
            {turf.amenities.map((a) => (
              <AmenityTag key={a} label={a} />
            ))}
          </View>
        </Section>

        {/* ✅ Sports */}
        <Section title="Available Sports & Types">
          <View style={styles.wrapRow}>
            {turf.sportsAvailable.map((s, i) => (
              <AmenityTag
                key={s}
                label={s}
                style={i === 0 ? styles.activeSport : undefined}
                textStyle={i === 0 ? styles.activeSportText : undefined}
              />
            ))}
          </View>

          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1543352631-14ddcdc6ae06',
            }}
            style={styles.sportImg}
          />

          <Text style={styles.sportCaption}>Turf – Foot Ball & Cricket 7v7</Text>
        </Section>

        {/* ✅ Offers */}
        <Section title="Offers">
          <View style={styles.offerCard}>
            <Text style={styles.offerTag}>FIRSTBOOK</Text>
            <Text style={styles.offerDetail}>
              Get a 20% Offer on your first booking
            </Text>
          </View>
        </Section>

        {/* ✅ Reviews */}
        <Section title="Ratings & Reviews">
          {turf.reviews.map((r, idx) => (
            <View key={idx} style={styles.reviewRow}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{r.user[0]}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <View style={styles.reviewHeader}>
                  <Text style={styles.reviewName}>{r.user}</Text>
                  <RatingStars rating={r.rating} />
                </View>
                <Text style={styles.reviewText}>{r.comment}</Text>
              </View>
            </View>
          ))}
        </Section>

        {/* ✅ Map */}
        <Section title="Map View">
          <View style={styles.mapBox}>
            <Ionicons name="location" size={26} color="#111" />
          </View>

          <TouchableOpacity style={styles.blackBtn}>
            <Text style={styles.blackBtnText}>Get Direction</Text>
          </TouchableOpacity>
        </Section>
      </ScrollView>

      {/* ✅ Sticky Bottom Bar */}
      <StickyBookingBar pricePerHour={turf.pricePerHour} />
    </SafeAreaView>
  );
}

/* ✅ Styles */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },

  banner: {
    width: '100%',
    height: 300,
    position: 'relative',
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
    overflow: 'hidden',
  },
  bannerImg: {
    width: '100%',
    height: '100%',
  },
  bannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.15)',
  },

  topIcons: {
    position: 'absolute',
    top: 18,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  iconCircle: {
    width: 34,
    height: 34,
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
    shadowColor: '#000',
    shadowOpacity: 0.10,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },

  dotsRow: {
    position: 'absolute',
    bottom: 18,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.5)',
    marginHorizontal: 4,
  },

  dotActive: {
    width: 18,
    backgroundColor: '#FFFFFF',
  },

  card: {
    backgroundColor: '#FFF',
    marginTop: -24,
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 20,
    elevation: 5,
  },

  turfName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
  addressLine: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },

  ratingPill: {
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingValue: {
    fontSize: 12,
    fontWeight: '700',
    marginRight: 6,
  },

  buttonRow: {
    flexDirection: 'row',
    marginTop: 16,
    alignItems: 'center',
  },
  outlineBtn: {
    flex: 1,
    height: 42,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    backgroundColor: '#FFF',
  },
  outlineText: { fontSize: 13, fontWeight: '600', color: '#111' },

  tabsRow: {
    flexDirection: 'row',
    marginTop: 16,
  },
  tab: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    backgroundColor: '#F3F4F6',
    borderRadius: 20,
    marginRight: 8,
  },
  tabActive: { backgroundColor: '#111827' },
  tabText: { fontSize: 12, color: '#6B7280' },
  tabTextActive: { color: '#FFF', fontWeight: '600' },

  aboutText: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 10,
    lineHeight: 18,
  },

  timingBox: {
    padding: 12,
    backgroundColor: '#FFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EEE',
  },
  timingText: { fontWeight: '600', color: '#111' },
  timingNote: { marginTop: 4, color: '#888' },

  wrapRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 4,
  },

  sportImg: {
    width: '100%',
    height: 160,
    borderRadius: 12,
    marginTop: 14,
  },
  sportCaption: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 8,
  },

  activeSport: {
    backgroundColor: '#111827',
  },
  activeSportText: {
    color: '#FFF',
    fontWeight: '600',
  },

  offerCard: {
    padding: 14,
    backgroundColor: '#E8FFF1',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#A7EFC5',
  },
  offerTag: {
    fontSize: 12,
    fontWeight: '700',
    color: '#059669',
  },
  offerDetail: {
    marginTop: 6,
    fontSize: 12,
    color: '#444',
  },

  reviewRow: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    padding: 12,
    borderRadius: 12,
    borderColor: '#EEE',
    borderWidth: 1,
    marginBottom: 10,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E8F6F9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: { fontWeight: '700', color: '#0D5C63' },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  reviewName: { fontWeight: '700', color: '#111' },
  reviewText: {
    marginTop: 6,
    color: '#555',
    fontSize: 12,
    lineHeight: 18,
  },

  mapBox: {
    width: '100%',
    height: 180,
    backgroundColor: '#E5E7EB',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  blackBtn: {
    backgroundColor: '#111',
    paddingVertical: 12,
    borderRadius: 24,
    marginTop: 12,
  },
  blackBtnText: {
    color: '#FFF',
    textAlign: 'center',
    fontWeight: '600',
  },
});
