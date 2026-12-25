import { useState } from 'react';
import { Pressable, Text, TextInput } from 'react-native';
import { Button, Glass, Screen, useTheme } from '../src/ui';
import { supabase } from '../src/supabase';

export default function Login() {
  const t = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [signUp, setSignUp] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  async function run(task: () => Promise<{ error: Error | null }>, ok: string) {
    setBusy(true); setNote('');
    try { const { error } = await task(); setNote(error ? error.message : ok); }
    catch { setNote('Could not reach the server. Check your connection and try again.'); }
    setBusy(false);
  }
  const auth = supabase!.auth;
  const input = { color: t.text, borderColor: t.edge, borderWidth: 1, borderRadius: 16, padding: 14 };
  const link = { color: t.accent, fontWeight: '600' as const, textAlign: 'center' as const, padding: 6 };
  return (
    <Screen title={signUp ? 'Create your account' : 'Welcome to Sharatune'}>
      <Glass>
        <TextInput style={input} placeholder="Email" placeholderTextColor={t.soft} autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
        <TextInput style={input} placeholder="Password" placeholderTextColor={t.soft} secureTextEntry value={password} onChangeText={setPassword} />
        <Button label={busy ? 'Please wait…' : signUp ? 'Sign up' : 'Log in'} disabled={busy || !email || !password}
          onPress={() => run(() => signUp ? auth.signUp({ email, password }) : auth.signInWithPassword({ email, password }), signUp ? 'Check your email to confirm your account.' : '')} />
        <Pressable disabled={busy || !email} onPress={() => run(() => auth.resetPasswordForEmail(email), 'Password reset email sent.')}><Text style={link}>Forgot password?</Text></Pressable>
        <Pressable onPress={() => setSignUp(!signUp)}><Text style={link}>{signUp ? 'I already have an account' : 'Create an account'}</Text></Pressable>
        {!!note && <Text style={{ color: t.text }}>{note}</Text>}
      </Glass>
    </Screen>
  );
}
