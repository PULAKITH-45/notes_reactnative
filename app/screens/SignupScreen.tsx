import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    StyleSheet,
    Text, TextInput, TouchableOpacity,
    View
} from 'react-native';
import { useAuth } from '../../context/AuthContext';

export default function SignupScreen() {
  const router = useRouter();
  const { signup } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = async () => {
    if (!name || !email || !password) {
      Alert.alert('Error', 'Please fill all fields!');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters!');
      return;
    }
    const success = await signup(name, email, password);
    if (success) {
      router.replace('/screens/NotesListScreen');
    } else {
      Alert.alert('Error', 'Email already exists!');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📝 Notes App</Text>
      <Text style={styles.subtitle}>Create your account</Text>

      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Password (min 6 characters)"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.signupBtn} onPress={handleSignup}>
        <Text style={styles.signupBtnText}>Sign Up</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.loginBtn}
        onPress={() => router.push('/screens/LoginScreen')}
      >
        <Text style={styles.loginBtnText}>
          Already have an account? Login
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, backgroundColor: '#f5f5f5',
    justifyContent: 'center', padding: 24,
  },
  title: { fontSize: 32, fontWeight: 'bold', color: '#6200ee', textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#999', textAlign: 'center', marginBottom: 32 },
  input: {
    backgroundColor: '#fff', borderRadius: 10, padding: 14,
    fontSize: 16, borderWidth: 1, borderColor: '#ddd', marginBottom: 16,
  },
  signupBtn: {
    backgroundColor: '#6200ee', padding: 16,
    borderRadius: 10, alignItems: 'center', marginBottom: 12,
  },
  signupBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  loginBtn: { alignItems: 'center', padding: 12 },
  loginBtnText: { color: '#6200ee', fontSize: 15 },
});