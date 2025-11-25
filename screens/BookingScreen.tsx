import { useMemo, useState, useContext, useLayoutEffect } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import turf from '../data/turf.json';
import { BookingContext, Booking } from '../context/BookingContext';
import { useNavigation } from '@react-navigation/native';

const PERIODS = ['Morning', 'Noon', 'Evening', 'Twilight'] as const;

const SLOTS: Record<(typeof PERIODS)[number], string[]> = {
  Morning: ['06:00-07:00', '07:00-08:00', '08:00-09:00', '09:00-10:00'],
  Noon: ['12:00-13:00', '13:00-14:00', '14:00-15:00'],
  Evening: ['17:00-18:00', '18:00-19:00', '19:00-20:00'],
  Twilight: ['20:00-21:00', '21:00-22:00', '22:00-23:00'],
};

function nextDays(n: number) {
  const out: Date[] = [];
  const now = new Date();
  for (let i = 0; i < n; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    out.push(d);
  }
  return out;
}

export default function BookingScreen() {
  const { addBooking } = useContext(BookingContext);
  const navigation = useNavigation<any>();

  // ✅ Hide default header
  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
  }, [navigation]);

  const days = useMemo(() => nextDays(10), []);

  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [period, setPeriod] = useState<(typeof PERIODS)[number] | null>('Noon');
  const [slot, setSlot] = useState<string | null>(null);
  const [court, setCourt] = useState<'Court A' | 'Court B'>('Court B');
  const [players, setPlayers] = useState<number>(5);

  const valid = !!selectedDate && !!slot;

  const onNext = async () => {
    if (!valid) return;
    const booking: Booking = {
      id: String(Date.now()),
      turfId: turf.id,
      turfName: turf.name,
      date: selectedDate!,
      slot: slot!,
      period: (period || 'Noon') as any,
      court,
      players,
      pricePerHour: turf.pricePerHour,
    };
    await addBooking(booking);
    navigation.navigate('MyBookings');
  };

  return (
    <SafeAreaView style={styles.container}>

      {/* ✅ Only ONE top bar now */}
      <View style={styles.topBar}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={20} color="#111" />
        </Pressable>
        <Text style={styles.turfName}>Xciteplay Club</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>

        {/* ✅ Month Title */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Select Date</Text>
          <Text style={styles.monthText}>November 2025</Text>
        </View>

        {/* ✅ Date Selector */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ paddingHorizontal: 16 }}>
          <View style={styles.row}>
            {days.map((d) => {
              const label = d.getDate();
              const iso = d.toISOString().slice(0, 10);
              const isSelected = selectedDate === iso;
              return (
                <Pressable
                  key={iso}
                  onPress={() => setSelectedDate(iso)}
                  style={[
                    styles.dateBox,
                    isSelected && styles.dateBoxActive,
                  ]}
                >
                  <Text style={[styles.dateNum, isSelected && styles.dateNumActive]}>{label}</Text>
                </Pressable>
              );
            })}
          </View>
        </ScrollView>

        {/* ✅ Time Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Time</Text>
          <Text style={styles.slotLabel}>8 slots available for today</Text>
        </View>

        {/* ✅ Time Period Pills */}
        <View style={styles.rowWrap}>
          {PERIODS.map((p) => (
            <Pressable
              key={p}
              onPress={() => {
                setPeriod(p);
                setSlot(null);
              }}
              style={[styles.periodPill, period === p && styles.periodActive]}
            >
              <Text style={[styles.periodText, period === p && styles.periodTextActive]}>
                {p}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* ✅ Slots */}
        <View style={styles.rowWrap}>
          {(period ? SLOTS[period] : []).map((s) => (
            <Pressable
              key={s}
              onPress={() => setSlot(s)}
              style={[styles.slotPill, slot === s && styles.slotActive]}
            >
              <Text style={[styles.slotText, slot === s && styles.slotTextActive]}>{s}</Text>
            </Pressable>
          ))}
        </View>

        {/* ✅ Court */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Cricket Court</Text>
        </View>

        <View style={styles.row}>
          {(['Court A', 'Court B'] as const).map((c) => (
            <Pressable
              key={c}
              onPress={() => setCourt(c)}
              style={[
                styles.courtBtn,
                court === c && styles.courtActive,
              ]}
            >
              <Text
                style={[
                  styles.courtText,
                  court === c && styles.courtTextActive,
                ]}
              >
                {c}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* ✅ Players */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Players Count</Text>
        </View>

        <View style={styles.playerBox}>
          <Pressable
            onPress={() => setPlayers((p) => Math.max(1, p - 1))}
            style={styles.counterBtn}
          >
            <Text style={styles.counterText}>-</Text>
          </Pressable>

          <Text style={styles.playerCount}>{players} Players</Text>

          <Pressable
            onPress={() => setPlayers((p) => Math.min(20, p + 1))}
            style={styles.counterBtn}
          >
            <Text style={styles.counterText}>+</Text>
          </Pressable>
        </View>

      </ScrollView>

      {/* ✅ Bottom Bar */}
      <View style={styles.footer}>
        <Text style={styles.priceText}>₹1200 • ₹240 per player</Text>
        <Pressable
          onPress={onNext}
          disabled={!valid}
          style={[styles.nextBtn, !valid && styles.nextDisabled]}
        >
          <Text style={styles.nextText}>Next</Text>
        </Pressable>
      </View>

    </SafeAreaView>
  );
}

/* ✅ Styles */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },

  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    backgroundColor: '#FFF',
    elevation: 2,
  },
  backBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  turfName: {
    flex: 1,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '700',
    color: '#111',
    marginRight: 24,
  },

  section: { paddingHorizontal: 16, marginTop: 20 },
  sectionHeader: { paddingHorizontal: 16, marginTop: 20 },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: '#111' },
  monthText: { marginTop: 4, color: '#6B7280', fontSize: 12 },
  slotLabel: { marginTop: 6, color: '#6B7280', fontSize: 12 },

  row: { flexDirection: 'row', alignItems: 'center' },
  rowWrap: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 16, marginTop: 8 },

  dateBox: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  dateBoxActive: { backgroundColor: '#0AA679' },
  dateNum: { fontSize: 14, fontWeight: '600', color: '#111' },
  dateNumActive: { color: '#FFF' },

  periodPill: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    marginRight: 8,
    marginTop: 8,
  },
  periodActive: { backgroundColor: '#111' },
  periodText: { fontSize: 13, color: '#6B7280' },
  periodTextActive: { color: '#FFF', fontWeight: '600' },

  slotPill: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    marginRight: 8,
    marginTop: 8,
  },
  slotActive: { backgroundColor: '#0AA679' },
  slotText: { fontSize: 12, color: '#6B7280' },
  slotTextActive: { color: '#FFF', fontWeight: '600' },

  courtBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#FFF',
    alignItems: 'center',
    marginRight: 8,
  },
  courtActive: {
    borderColor: '#0AA679',
    backgroundColor: '#E8FFF3',
  },
  courtText: { fontSize: 13, fontWeight: '500', color: '#6B7280' },
  courtTextActive: { color: '#0AA679', fontWeight: '700' },

  playerBox: {
    marginTop: 12,
    backgroundColor: '#FFF',
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 10,
    alignItems: 'center',
    marginHorizontal: 16,
  },
  counterBtn: {
    width: 32,
    height: 32,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  counterText: { fontSize: 18, fontWeight: '700', color: '#111' },
  playerCount: { fontSize: 14, fontWeight: '600', color: '#111' },

  footer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#FFF',
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    alignItems: 'center',
    elevation: 10,
  },
  priceText: { fontSize: 14, fontWeight: '700', color: '#111' },
  nextBtn: {
    backgroundColor: '#0AA679',
    paddingVertical: 12,
    paddingHorizontal: 34,
    borderRadius: 24,
  },
  nextDisabled: { backgroundColor: '#9CA3AF' },
  nextText: { color: '#FFF', fontWeight: '700', fontSize: 14 },
});
