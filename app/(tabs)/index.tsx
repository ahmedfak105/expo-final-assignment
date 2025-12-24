import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';

export default function HomeScreen() {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [savedProfile, setSavedProfile] = useState<any>(null);
  const [lastUser, setLastUser] = useState<any>(null);

  useEffect(() => {
    loadProfile();
    loadLastUser();
  }, []);

  const loadProfile = async () => {
    const data = await AsyncStorage.getItem('profile');
    if (data) setSavedProfile(JSON.parse(data));
    else setSavedProfile(null);
  };

  const loadLastUser = async () => {
    const data = await AsyncStorage.getItem('lastUser');
    if (data) setLastUser(JSON.parse(data));
  };

  const saveProfile = async () => {
    const profile = { name, city };
    await AsyncStorage.setItem('profile', JSON.stringify(profile));
    loadProfile();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home</Text>

      <TextInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <TextInput
        placeholder="City"
        value={city}
        onChangeText={setCity}
        style={styles.input}
      />

      <Button title="Save Profile" onPress={saveProfile} />
      <Button title="Open Profile" onPress={() => router.push('/profile')} />
      <Button title="Open API List" onPress={() => router.push('/api-list')} />

      <View style={styles.result}>
        {savedProfile ? (
          <>
            <Text>Saved name: {savedProfile.name}</Text>
            <Text>Saved city: {savedProfile.city}</Text>
          </>
        ) : (
          <Text>No profile saved</Text>
        )}
      </View>

      {lastUser && (
        <View style={{ marginTop: 20 }}>
          <Text>Last opened user:</Text>
          <Text>{lastUser.name}</Text>
          <Text>{lastUser.email}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, marginBottom: 20 },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  result: { marginTop: 20 },
});
