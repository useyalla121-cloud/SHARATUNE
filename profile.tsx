import { Alert } from 'react-native';
import { Button, Empty, Screen } from '../../src/ui';
import { supabase } from '../../src/supabase';

export default function Profile() {
  return (
    <Screen title="Profile">
      {supabase
        ? <Button label="Log out" onPress={async () => { const { error } = await supabase!.auth.signOut(); if (error) Alert.alert('Could not log out', error.message); }} />
        : <Empty text="Sign-in is off because the backend keys have not been added." />}
    </Screen>
  );
}
