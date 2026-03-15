import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { useAuth } from '../../context/AuthContext';

type Note = {
  id: string;
  title: string;
  body: string;
  date: string;
};

export default function NotesListScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [notes, setNotes] = useState<Note[]>([]);

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    const data = await AsyncStorage.getItem(`notes_${user?.email}`);
    if (data) setNotes(JSON.parse(data));
  };

  const deleteNote = async (id: string) => {
    Alert.alert('Delete Note', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete', style: 'destructive', onPress: async () => {
          const updated = notes.filter(n => n.id !== id);
          setNotes(updated);
          await AsyncStorage.setItem(
            `notes_${user?.email}`,
            JSON.stringify(updated)
          );
        }
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcome}>Hi, {user?.name}! 👋</Text>
        <TouchableOpacity
          style={styles.profileBtn}
          onPress={() => router.push('/screens/ProfileScreen')}
        >
          <Text style={styles.profileBtnText}>Profile</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.empty}>No notes yet. Add one!</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardContent}>
              <Text style={styles.noteTitle}>{item.title}</Text>
              <Text style={styles.noteBody} numberOfLines={2}>
                {item.body}
              </Text>
              <Text style={styles.noteDate}>{item.date}</Text>
            </View>
            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => deleteNote(item.id)}
            >
              <Text style={styles.deleteBtnText}>🗑️</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push('/screens/AddNoteScreen')}
      >
        <Text style={styles.fabText}>+ Add Note</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 16 },
  header: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 16,
  },
  welcome: { fontSize: 20, fontWeight: 'bold', color: '#333' },
  profileBtn: { backgroundColor: '#6200ee', padding: 8, borderRadius: 8 },
  profileBtnText: { color: '#fff', fontSize: 14 },
  empty: { textAlign: 'center', marginTop: 50, fontSize: 16, color: '#999' },
  card: {
    backgroundColor: '#fff', borderRadius: 12, padding: 16,
    marginBottom: 12, elevation: 3, flexDirection: 'row',
    justifyContent: 'space-between', alignItems: 'center',
  },
  cardContent: { flex: 1 },
  noteTitle: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  noteBody: { fontSize: 14, color: '#666', marginTop: 4 },
  noteDate: { fontSize: 11, color: '#999', marginTop: 6 },
  deleteBtn: { padding: 8 },
  deleteBtnText: { fontSize: 20 },
  fab: {
    backgroundColor: '#6200ee', padding: 16, borderRadius: 50,
    alignItems: 'center', margin: 16,
  },
  fabText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});