import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

type Props = {
  pricePerHour: number;
};

export default function StickyBookingBar({ pricePerHour }: Props) {
  const navigation = useNavigation<any>();
  return (
    <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0 }}>
      <View
        style={{
          margin: 12,
          borderWidth: 1,
          borderColor: '#EEE',
          backgroundColor: '#FFF',
          padding: 12,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderRadius: 12,
        }}
      >
        <Text style={{ fontSize: 16 }}>
          <Text style={{ fontWeight: '800' }}>₹{pricePerHour}</Text> / hour
        </Text>
        <Pressable
          onPress={() => navigation.navigate('Booking')}
          style={{ backgroundColor: '#1F7A8C', paddingHorizontal: 18, paddingVertical: 12, borderRadius: 10, flexDirection: 'row', alignItems: 'center' }}
        >
          <Ionicons name="calendar" size={18} color="#FFF" style={{ marginRight: 8 }} />
          <Text style={{ color: '#FFF', fontWeight: '800' }}>Book Now</Text>
        </Pressable>
      </View>
    </View>
  );
}