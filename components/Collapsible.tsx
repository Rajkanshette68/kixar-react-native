import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';

type Props = {
  title: string;
  children: React.ReactNode;
};

export default function Collapsible({ title, children }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <View style={{ marginVertical: 6 }}>
      <Pressable onPress={() => setOpen((v) => !v)} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 8 }}>
        <Text style={{ fontWeight: '700' }}>{title}</Text>
        <Text style={{ color: '#1F7A8C', fontWeight: '700' }}>{open ? 'Hide' : 'Show'}</Text>
      </Pressable>
      {open ? <View style={{ marginTop: 6 }}>{children}</View> : null}
    </View>
  );
}