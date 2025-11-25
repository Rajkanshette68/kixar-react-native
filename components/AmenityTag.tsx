import { Text, View } from 'react-native';

type Props = {
  label: string;
};

export default function AmenityTag({ label }: Props) {
  return (
    <View
      style={{
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 16,
        paddingHorizontal: 12,
        paddingVertical: 6,
        marginRight: 8,
        marginBottom: 8,
      }}
    >
      <Text style={{ fontSize: 12, color: '#333' }}>{label}</Text>
    </View>
  );
}