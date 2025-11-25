import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Booking = {
  id: string;
  turfId: string;
  turfName: string;
  date: string; // ISO date
  slot: string; // e.g. 07:00-08:00
  period: 'Morning' | 'Noon' | 'Evening' | 'Twilight';
  court: 'Court A' | 'Court B';
  players: number;
  pricePerHour: number;
};

type BookingContextType = {
  bookings: Booking[];
  addBooking: (b: Booking) => Promise<void>;
  clearAll: () => Promise<void>;
  ready: boolean;
};

export const BookingContext = createContext<BookingContextType>({
  bookings: [],
  addBooking: async () => {},
  clearAll: async () => {},
  ready: false,
});

const STORAGE_KEY = 'BOOKINGS_V1';

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) setBookings(JSON.parse(raw));
      } finally {
        setReady(true);
      }
    })();
  }, []);

  const persist = useCallback(async (next: Booking[]) => {
    setBookings(next);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }, []);

  const addBooking = useCallback(async (b: Booking) => {
    const next = [b, ...bookings];
    await persist(next);
  }, [bookings, persist]);

  const clearAll = useCallback(async () => {
    await persist([]);
  }, [persist]);

  const value = useMemo(() => ({ bookings, addBooking, clearAll, ready }), [bookings, addBooking, clearAll, ready]);

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}