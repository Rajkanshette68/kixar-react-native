import { useContext } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { BookingContext } from '../context/BookingContext';

export default function MyBookingsScreen() {
  const { bookings, ready } = useContext(BookingContext);

  if (ready && bookings.length === 0) {
    return (
      <SafeAreaView style={styles.emptyContainer}>
        <Image
          source={{
            uri: 'https://cdn-icons-png.flaticon.com/512/4076/4076549.png',
          }}
          style={styles.emptyImg}
        />
        <Text style={styles.emptyTitle}>No Bookings Yet</Text>
        <Text style={styles.emptySubtitle}>
          Your bookings will appear here once you make one.
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.screenTitle}>My Bookings</Text>

      <FlatList
        data={bookings}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            {/* Turf Image */}
            <Image
              source={{
                uri: 'https://images.pexels.com/photos/114296/pexels-photo-114296.jpeg?auto=compress&cs=tinysrgb&w=800',
              }}
              style={styles.cardImg}
            />

            <View style={{ flex: 1 }}>
              <Text style={styles.turfName}>{item.turfName}</Text>

              {/* Date */}
              <View style={styles.row}>
                <Ionicons name="calendar-outline" size={16} color="#555" />
                <Text style={styles.rowText}>{item.date}</Text>
              </View>

              {/* Time */}
              <View style={styles.row}>
                <Ionicons name="time-outline" size={16} color="#555" />
                <Text style={styles.rowText}>
                  {item.slot} ({item.period})
                </Text>
              </View>

              {/* Court & Players */}
              <View style={styles.row}>
                <Ionicons name="grid-outline" size={16} color="#555" />
                <Text style={styles.rowText}>{item.court}</Text>
              </View>

              <View style={styles.row}>
                <Ionicons name="people-outline" size={16} color="#555" />
                <Text style={styles.rowText}>{item.players} Players</Text>
              </View>
            </View>

            {/* Price Badge */}
            <View style={styles.priceTag}>
              <Text style={styles.priceText}>₹{item.pricePerHour}/hr</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

/* ✅ Styles */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FB' },

  screenTitle: {
    fontSize: 22,
    fontWeight: '800',
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#111',
  },

  /* ✅ Card */
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 14,
    marginBottom: 14,
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },

  cardImg: {
    width: 70,
    height: 70,
    borderRadius: 10,
    marginRight: 12,
  },

  turfName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111',
    marginBottom: 6,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },

  rowText: {
    marginLeft: 6,
    color: '#555',
    fontSize: 13,
  },

  priceTag: {
    backgroundColor: '#0D5C63',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginLeft: 8,
  },

  priceText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 12,
  },

  /* ✅ Empty State */
  emptyContainer: {
    flex: 1,
    backgroundColor: '#F8F9FB',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },

  emptyImg: {
    width: 120,
    height: 120,
    marginBottom: 16,
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 6,
    color: '#111',
  },

  emptySubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    width: '80%',
  },
});
