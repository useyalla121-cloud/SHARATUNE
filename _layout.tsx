import { Tabs } from 'expo-router';
import { TabBar } from '../../src/TabBar';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }} tabBar={p => <TabBar {...p} />}>
      {['index', 'search', 'library', 'offline', 'profile'].map(n => <Tabs.Screen key={n} name={n} />)}
    </Tabs>
  );
}
