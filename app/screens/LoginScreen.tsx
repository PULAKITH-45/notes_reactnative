import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    StyleSheet,
    Text, TextInput, TouchableOpacity,
    View
} from 'react-native';
import { useAuth } from '../../context/AuthContext';

export default function LoginScreen() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill all fields!');
      return;
    }
    const success = await login(email, password);
    if (success) {
      router.replace('/screens/NotesListScreen');
    } else {
      Alert.alert('Error', 'Invalid email or password!');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📝 Notes App</Text>
      <Text style={styles.subtitle}>Login to continue</Text>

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
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
        <Text style={styles.loginBtnText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.signupBtn}
        onPress={() => router.push('/screens/SignupScreen')}
      >
        <Text style={styles.signupBtnText}>
          Don't have an account? Sign Up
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
  loginBtn: {
    backgroundColor: '#6200ee', padding: 16,
    borderRadius: 10, alignItems: 'center', marginBottom: 12,
  },
  loginBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  signupBtn: { alignItems: 'center', padding: 12 },
  signupBtnText: { color: '#6200ee', fontSize: 15 },
});