import 'react-native-url-polyfill/auto';
import * as S from 'expo-secure-store';
import { createClient } from '@supabase/supabase-js';

// Sessions exceed SecureStore's per-item size, so they are stored in chunks.
const storage = {
  async getItem(k: string) {
    const n = Number(await S.getItemAsync(`${k}.n`));
    if (!n) return null;
    const parts = await Promise.all(Array.from({ length: n }, (_, i) => S.getItemAsync(`${k}.${i}`)));
    return parts.join('');
  },
  async setItem(k: string, v: string) {
    const n = Math.ceil(v.length / 1800);
    for (let i = 0; i < n; i++) await S.setItemAsync(`${k}.${i}`, v.slice(i * 1800, (i + 1) * 1800));
    await S.setItemAsync(`${k}.n`, String(n));
  },
  async removeItem(k: string) { await S.deleteItemAsync(`${k}.n`); },
};
const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
export const supabase = url && key
  ? createClient(url, key, { auth: { storage, persistSession: true, detectSessionInUrl: false } })
  : null;
