import { View, Text, Button, StyleSheet } from 'react-native';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';

export default function ProfileScreen() {
  const [profile, setProfile] = useState<{
    name: string;
    city: string;
  } | null>(null);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const data = await AsyncStorage.getItem('profile');
    if (data) {
      setProfile(JSON.parse(data));
    }
  };

  const clearProfile = async () => {
    await AsyncStorage.removeItem('profile');
    setProfile(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>

      {profile ? (
        <>
          <Text>Name: {profile.name}</Text>
          <Text>City: {profile.city}</Text>
        </>
      ) : (
        <Text>No profile found</Text>
      )}

      <Button title="Clear Profile" onPress={clearProfile} />
      <Button title="Back Home" onPress={() => router.push('/')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, marginBottom: 20 },
});
