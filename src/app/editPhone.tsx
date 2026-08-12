import api from '@/app/utils/crud-api';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { RadioButton } from 'react-native-paper';

const EditPhone = () => {
  const { id, name, sect, tel } = useLocalSearchParams();
  const [newName, setNewName] = useState((name as string) || '');
  const [newSect, setNewSect] = useState((sect as string) || 'CED');
  const [newTel, setNewTel] = useState((tel as string) || '');
  const router = useRouter();

  const updatePhone = async () => {
    if (!newName.trim() || !newSect.trim() || !newTel.trim()) {
      Alert.alert("Notice", "Please fill in all information.");
      return;
    }

    try {
      await api.put('phones/' + id, {
        name: newName.trim(),
        sect: newSect.trim(),
        tel: newTel.trim()
      });

      await new Promise((resolve) => setTimeout(resolve, 100));

      if (router.canGoBack()) {
        router.back();
      } else {
        router.replace('/');
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>UPDATE RECORD</Text>
        
        <View style={styles.inputGroup}>
          <Text style={styles.label}>FULL NAME</Text>
          <TextInput 
            style={styles.input}
            value={newName}
            onChangeText={setNewName}
            placeholder='Your Name'
            placeholderTextColor="#475569"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>SECTION</Text>
          <RadioButton.Group value={newSect} onValueChange={setNewSect}>
            <View style={styles.radioRow}>
              <View style={styles.radioOption}>
                <RadioButton value="CED" color="#818CF8" uncheckedColor="#475569" />
                <Text style={styles.radioText}>CED</Text>
              </View>
              <View style={styles.radioOption}>
                <RadioButton value="TCT" color="#2DD4BF" uncheckedColor="#475569" />
                <Text style={styles.radioText}>TCT</Text>
              </View>
            </View>
          </RadioButton.Group>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>TELEPHONE</Text>
          <TextInput 
            style={styles.input}
            value={newTel}
            onChangeText={setNewTel}
            placeholder='Phone No.' 
            placeholderTextColor="#475569"
            keyboardType='phone-pad'
          />
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity 
            onPress={() => {
              if (router.canGoBack()) router.back();
              else router.replace('/');
            }}
            style={styles.cancelButton}
          >
            <Text style={styles.cancelText}>CANCEL</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={updatePhone} style={styles.submitButton}>
            <Text style={styles.submitText}>APPLY CHANGES</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default EditPhone;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: '#1E293B',
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: '#334155',
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: '#F8FAFC',
    textAlign: 'center',
    marginBottom: 24,
    letterSpacing: 1,
  },
  inputGroup: { marginBottom: 18 },
  label: {
    fontSize: 11,
    fontWeight: '800',
    color: '#64748B',
    marginBottom: 8,
    letterSpacing: 1,
  },
  input: {
    height: 48,
    backgroundColor: '#0F172A',
    borderColor: '#334155',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#F8FAFC',
  },
  radioRow: { flexDirection: 'row', alignItems: 'center' },
  radioOption: { flexDirection: 'row', alignItems: 'center', marginRight: 24 },
  radioText: { fontSize: 14, color: '#94A3B8', fontWeight: '600' },
  buttonRow: { flexDirection: 'row', gap: 12, marginTop: 12 },
  cancelButton: {
    flex: 1,
    backgroundColor: '#334155',
    paddingVertical: 14,
    borderRadius: 10,
  },
  cancelText: { color: '#94A3B8', fontWeight: '800', textAlign: 'center', fontSize: 12, letterSpacing: 0.5 },
  submitButton: {
    flex: 1,
    backgroundColor: '#F59E0B',
    paddingVertical: 14,
    borderRadius: 10,
  },
  submitText: { color: '#FFFFFF', fontWeight: '800', textAlign: 'center', fontSize: 12, letterSpacing: 0.5 },
});