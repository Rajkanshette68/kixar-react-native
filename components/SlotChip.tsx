import { Pressable, Text } from 'react-native';

type Props = {
  label: string;
  selected?: boolean;
  onPress?: () => void;
};

export default function SlotChip({ label, selected, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        borderWidth: 1,
        borderColor: selected ? '#1F7A8C' : '#DDD',
        backgroundColor: selected ? '#E8F6F9' : '#FFF',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 12,
        marginRight: 8,
        marginBottom: 8,
      }}
    >
      <Text style={{ color: selected ? '#0D5C63' : '#333', fontSize: 13 }}>{label}</Text>
    </Pressable>
  );
}