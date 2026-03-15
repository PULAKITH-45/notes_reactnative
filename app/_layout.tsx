import { Stack, useRouter, useSegments } from 'expo-router';
import { useEffect } from 'react';
import { AuthProvider, useAuth } from '../context/AuthContext';

function RootLayoutNav() {
  const { user } = useAuth();
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    const inAuthGroup = segments[0] === 'screens' &&
      (segments[1] === 'LoginScreen' || segments[1] === 'SignupScreen');

    if (!user && !inAuthGroup) {
      router.replace('/screens/LoginScreen');
    } else if (user && inAuthGroup) {
      router.replace('/screens/NotesListScreen');
    }
  }, [user]);

  return (
    <Stack>
      <Stack.Screen name="screens/LoginScreen" options={{ title: 'Login', headerShown: false }} />
      <Stack.Screen name="screens/SignupScreen" options={{ title: 'Signup', headerShown: false }} />
      <Stack.Screen name="screens/NotesListScreen" options={{ title: 'My Notes' }} />
      <Stack.Screen name="screens/AddNoteScreen" options={{ title: 'Add Note' }} />
      <Stack.Screen name="screens/ProfileScreen" options={{ title: 'Profile' }} />
      <Stack.Screen name="index" options={{ headerShown: false }} />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootLayoutNav />
    </AuthProvider>
  );
}