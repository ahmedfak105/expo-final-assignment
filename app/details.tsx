import { View, Text, Button } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect } from 'react';

export default function DetailsScreen() {
  const { name, email } = useLocalSearchParams();

  useEffect(() => {
    const saveLastUser = async () => {
      await AsyncStorage.setItem(
        'lastUser',
        JSON.stringify({ name, email })
      );
    };

    saveLastUser();
  }, []);

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22 }}>Details</Text>
      <Text>Name: {name}</Text>
      <Text>Email: {email}</Text>

      <Button title="Back" onPress={() => router.back()} />
    </View>
  );
}
