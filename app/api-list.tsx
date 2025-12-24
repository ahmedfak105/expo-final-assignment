import {
    View,
    Text,
    FlatList,
    ActivityIndicator,
    TouchableOpacity,
    Button,
    TextInput,
  } from 'react-native';
  import { useEffect, useState } from 'react';
  import { router } from 'expo-router';
  
  export default function ApiListScreen() {
    const [data, setData] = useState<any[]>([]);
    const [filteredData, setFilteredData] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [search, setSearch] = useState('');
    const [refreshing, setRefreshing] = useState(false);
  
    const fetchData = async () => {
      try {
        setError(false);
        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        const json = await res.json();
        setData(json);
        setFilteredData(json);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    };
  
    useEffect(() => {
      fetchData();
    }, []);
  
    const handleSearch = (text: string) => {
      setSearch(text);
      const filtered = data.filter((item) =>
        item.name.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredData(filtered);
    };
  
    if (loading) return <ActivityIndicator size="large" />;
  
    if (error) return <Text>Failed to load data</Text>;
  
    return (
      <View style={{ flex: 1, padding: 20 }}>
        <TextInput
          placeholder="Search by name"
          value={search}
          onChangeText={handleSearch}
          style={{
            borderWidth: 1,
            padding: 10,
            marginBottom: 10,
            borderRadius: 5,
          }}
        />
  
        <FlatList
          data={filteredData}
          keyExtractor={(item) => item.id.toString()}
          refreshing={refreshing}
          onRefresh={() => {
            setRefreshing(true);
            fetchData();
          }}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() =>
                router.push({
                  pathname: '/details',
                  params: { name: item.name, email: item.email },
                })
              }
            >
              <Text style={{ fontSize: 16 }}>{item.name}</Text>
              <Text>{item.email}</Text>
            </TouchableOpacity>
          )}
        />
  
        <Button title="Back Home" onPress={() => router.push('/')} />
      </View>
    );
  }
  