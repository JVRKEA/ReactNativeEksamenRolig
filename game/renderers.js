// Renderers: React-komponenter, der tegner hver entity på skærmen.
// GameEngine sender alle felter fra entity'en som props (x, y, r, color ...).
// pointerEvents: 'none' gør, at tryk går igennem til GameEngine, som selv finder ud af, hvad der blev ramt.
import { View, Text } from 'react-native';

export function Bubble({ x, y, r, color }) {
  return (
    <View
      style={{
        pointerEvents: 'none',
        position: 'absolute',
        left: x - r,
        top: y - r,
        width: r * 2,
        height: r * 2,
        borderRadius: r,
        backgroundColor: color,
        opacity: 0.85,
      }}
    >
      {/* lille highlight, så den ligner en boble */}
      <View
        style={{
          pointerEvents: 'none',
          position: 'absolute',
          left: r * 0.4,
          top: r * 0.3,
          width: r * 0.35,
          height: r * 0.35,
          borderRadius: r * 0.18,
          backgroundColor: 'rgba(255,255,255,0.6)',
        }}
      />
    </View>
  );
}

// Ring der vokser og toner ud, når en boble er poppet
export function Pop({ x, y, r, age, duration, color }) {
  const t = Math.min(age / duration, 1); // 0 -> 1
  const size = r * (1 + 0.8 * t);
  return (
    <View
      style={{
        pointerEvents: 'none',
        position: 'absolute',
        left: x - size,
        top: y - size,
        width: size * 2,
        height: size * 2,
        borderRadius: size,
        borderWidth: 3,
        borderColor: color,
        opacity: 1 - t,
      }}
    />
  );
}

// Cirklen i åndedrætsøvelsen
export function BreathingCircle({ x, y, r, text, color, textColor }) {
  return (
    <View
      style={{
        pointerEvents: 'none',
        position: 'absolute',
        left: x - r,
        top: y - r,
        width: r * 2,
        height: r * 2,
        borderRadius: r,
        backgroundColor: color,
        opacity: 0.85,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text style={{ fontSize: 30, fontWeight: '700', color: textColor }}>{text}</Text>
    </View>
  );
}
