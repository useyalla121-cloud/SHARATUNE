import { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from './ui';

const ICONS: Record<string, [keyof typeof Ionicons.glyphMap, string]> = {
  index: ['home', 'Home'], search: ['search', 'Search'], library: ['albums', 'Library'],
  offline: ['arrow-down-circle', 'Offline'], profile: ['person', 'Profile'],
};

// Buttons stay still; only the glass indicator behind them moves.
export function TabBar({ state, navigation }: any) {
  const t = useTheme();
  const inset = useSafeAreaInsets();
  const [width, setWidth] = useState(0);
  const item = width / state.routes.length;
  const x = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.spring(x, { toValue: state.index * item, useNativeDriver: true, bounciness: 7 }).start();
  }, [state.index, item, x]);
  return (
    <View style={{ position: 'absolute', left: 14, right: 14, bottom: inset.bottom + 8, borderRadius: 40, borderWidth: 1.5, borderColor: t.edge, backgroundColor: t.bg[1], padding: 6 }}>
      <View style={{ flexDirection: 'row' }} onLayout={e => setWidth(e.nativeEvent.layout.width)}>
        <Animated.View style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: item, borderRadius: 30, borderWidth: 1.5, borderColor: '#C9A4EE', backgroundColor: 'rgba(170,120,230,0.18)', transform: [{ translateX: x }] }} />
        {state.routes.map((r: any, i: number) => {
          const [icon, label] = ICONS[r.name];
          const color = i === state.index ? t.accent : t.soft;
          return (
            <Pressable key={r.key} accessibilityRole="tab" accessibilityState={{ selected: i === state.index }} onPress={() => navigation.navigate(r.name)} style={{ flex: 1, alignItems: 'center', paddingVertical: 8 }}>
              <Ionicons name={icon} size={23} color={color} />
              <Text style={{ color, fontSize: 11 }}>{label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
