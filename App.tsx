import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TurfDetailsScreen from './screens/TurfDetailsScreen';
import BookingScreen from './screens/BookingScreen';
import MyBookingsScreen from './screens/MyBookingsScreen';
import { BookingProvider } from './context/BookingContext';

export default function App() {
  const Stack = createNativeStackNavigator();
  return (
    <BookingProvider>
      <NavigationContainer>
        <StatusBar style="dark" />
        <Stack.Navigator>
          <Stack.Screen name="TurfDetails" component={TurfDetailsScreen} />
          <Stack.Screen name="Booking" component={BookingScreen} />
          <Stack.Screen name="MyBookings" component={MyBookingsScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </BookingProvider>
  );
}
