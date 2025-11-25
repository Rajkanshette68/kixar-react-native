import { View } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

type Props = {
  rating: number; // 0..5, can be decimal
};

export default function RatingStars({ rating }: Props) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return (
    <View style={{ flexDirection: 'row' }}>
      {Array.from({ length: full }).map((_, i) => (
        <FontAwesome key={`f-${i}`} name="star" size={16} color="#F5A623" style={{ marginRight: 2 }} />
      ))}
      {half ? <FontAwesome name="star-half-full" size={16} color="#F5A623" style={{ marginRight: 2 }} /> : null}
      {Array.from({ length: empty }).map((_, i) => (
        <FontAwesome key={`e-${i}`} name="star-o" size={16} color="#F5A623" style={{ marginRight: 2 }} />
      ))}
    </View>
  );
}