import { ReactNode } from 'react';
import { View, Text } from 'react-native';

type Props = {
  title?: string;
  children: ReactNode;
};

export default function Section({ title, children }: Props) {
  return (
    <View style={{ paddingHorizontal: 16, paddingVertical: 12 }}>
      {title ? (
        <Text style={{ fontSize: 18, fontWeight: '600', marginBottom: 8 }}>{title}</Text>
      ) : null}
      {children}
    </View>
  );
}