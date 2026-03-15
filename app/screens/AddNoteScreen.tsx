import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    StyleSheet,
    Text, TextInput, TouchableOpacity,
    View
} from 'react-native';
import { useAuth } from '../../context/AuthContext';

type Note = {
  id: string;
  title: string;
  body: string;
  date: string;
};

export default function AddNoteScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a title!');
      return;
    }
    const existing = await AsyncStorage.getItem(`notes_${user?.email}`);
    const notes: Note[] = existing ? JSON.parse(existing) : [];
    const newNote: Note = {
      id: Date.now().toString(),
      title,
      body,
      date: new Date().toLocaleDateString(),
    };
    const updated = [newNote, ...notes];
    await AsyncStorage.setItem(
      `notes_${user?.email}`,
      JSON.stringify(updated)
    );
    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Note Title *</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter note title..."
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Note Content</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Write your note here..."
        value={body}
        onChangeText={setBody}
        multiline
        numberOfLines={6}
      />

      <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
        <Text style={styles.saveBtnText}>Save Note</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.cancelBtn}
        onPress={() => router.back()}
      >
        <Text style={styles.cancelBtnText}>Cancel</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 20 },
  label: { fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 6 },
  input: {
    backgroundColor: '#fff', borderRadius: 10, padding: 14,
    fontSize: 16, borderWidth: 1, borderColor: '#ddd', marginBottom: 16,
  },
  textArea: { height: 160, textAlignVertical: 'top' },
  saveBtn: {
    backgroundColor: '#6200ee', padding: 16,
    borderRadius: 10, alignItems: 'center', marginBottom: 12,
  },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  cancelBtn: {
    backgroundColor: '#fff', padding: 16,
    borderRadius: 10, alignItems: 'center',
    borderWidth: 1, borderColor: '#ddd',
  },
  cancelBtnText: { color: '#333', fontSize: 16 },
});