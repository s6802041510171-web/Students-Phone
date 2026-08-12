import Card from "@/app/components/card";
import api from "@/app/utils/crud-api";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, Pressable, SafeAreaView, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const [data, setData] = useState([]);

  const getData = async () => {
    try {
      const response = await api.get("phones");
      setData(response.data);
    } catch (err) {
      console.log("ERROR", err);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getData();
    }, [])
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.badge}>SYSTEM ONLINE</Text>
        <Text style={styles.title}>DIRECTORY<Text style={{ color: '#818CF8' }}>.IO</Text></Text>
        <Text style={styles.subtitle}>Manage student contact database</Text>
      </View>

      <Pressable
        onPress={() => router.push('/addPhone')}
        style={({ pressed }) => [
          styles.addButton,
          pressed && { opacity: 0.8, transform: [{ scale: 0.98 }] }
        ]}
      >
        <Text style={styles.addButtonText}>+ ADD NEW RECORD</Text>
      </Pressable>
      
      <FlatList
        data={data}
        keyExtractor={(item: any) => item.id.toString()}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }: { item: any }) => (
          <Card 
            phone={{
              id: item.id,
              name: item.name,
              sect: item.sect,
              tel: item.tel,
            }} 
            refresh={getData} 
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A', // Dark Slate
  },
  header: {
    paddingTop: 30,
    paddingBottom: 15,
    paddingHorizontal: 24,
  },
  badge: {
    color: '#34D399',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: '#F8FAFC',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
    fontWeight: '500',
  },
  addButton: {
    backgroundColor: '#6366F1', // Neon Indigo
    paddingVertical: 16,
    marginHorizontal: 20,
    marginVertical: 12,
    borderRadius: 14,
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  addButtonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1,
  },
});