import { ReactNode } from 'react';
import { Image, ScrollView, StyleSheet, Text, View, useColorScheme, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export function useTheme() {
  const dark = useColorScheme() === 'dark';
  return {
    bg: (dark ? ['#070A18', '#101233', '#1A0F2E'] : ['#FAF7EE', '#E4F4FB', '#F1E6F7']) as [string, string, string],
    text: dark ? '#FFFFFF' : '#08080C',
    soft: dark ? '#B9BDD1' : '#535A72',
    glass: dark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.55)',
    edge: dark ? 'rgba(190,210,255,0.22)' : 'rgba(150,165,195,0.45)',
    accent: '#9B45D9',
  };
}
export function Glass({ children, style }: { children: ReactNode; style?: object }) {
  const t = useTheme();
  return <View style={[s.glass, { backgroundColor: t.glass, borderColor: t.edge }, style]}>{children}</View>;
}
export function Button({ label, onPress, disabled }: { label: string; onPress: () => void; disabled?: boolean }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} disabled={disabled} style={({ pressed }) => ({ opacity: disabled ? 0.5 : pressed ? 0.75 : 1 })}>
      <LinearGradient colors={['#6C7BEA', '#C54BD6']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={s.button}>
        <Text style={s.buttonText}>{label}</Text>
      </LinearGradient>
    </Pressable>
  );
}
export function Screen({ title, children }: { title: string; children: ReactNode }) {
  const t = useTheme();
  const i = useSafeAreaInsets();
  return (
    <LinearGradient colors={t.bg} style={{ flex: 1 }}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 20, paddingTop: i.top + 16, paddingBottom: i.bottom + 110, gap: 16 }}>
        <View style={s.brand}>
          <Image source={require('../assets/icon.png')} style={s.logo} />
          <View>
            <Text style={[s.name, { color: t.accent }]}>SHARATUNE</Text>
            <Text style={{ color: t.soft, letterSpacing: 2, fontSize: 11 }}>FEEL EVERY BEAT</Text>
          </View>
        </View>
        <Text style={[s.title, { color: t.text }]}>{title}</Text>
        {children}
      </ScrollView>
    </LinearGradient>
  );
}
export function Empty({ text }: { text: string }) {
  const t = useTheme();
  return <Glass><Text style={{ color: t.soft, fontSize: 15, lineHeight: 22 }}>{text}</Text></Glass>;
}
const s = StyleSheet.create({
  glass: { borderWidth: 1.5, borderRadius: 24, padding: 18, gap: 12 },
  button: { borderRadius: 30, padding: 15, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  logo: { width: 52, height: 52, borderRadius: 13 },
  name: { fontSize: 22, fontWeight: '800' },
  title: { fontSize: 32, fontWeight: '800' },
});
