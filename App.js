import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import LoginScreen from './src/screens/LoginScreen';
import SignupScreen from './src/screens/SignupScreen';
import NotesListScreen from './src/screens/NotesListScreen';
import CreateEditNoteScreen from './src/screens/CreateEditNoteScreen';
import { ActivityIndicator, View } from 'react-native';

const Stack = createStackNavigator();

const AppNavigator = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {user ? (
          <>
            <Stack.Screen
              name="NotesList"
              component={NotesListScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="CreateEditNote"
              component={CreateEditNoteScreen}
              options={{ title: 'New Note' }}
            />
          </>
        ) : (
          <>
            <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Signup" component={SignupScreen} options={{ headerShown: false }} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

import { NotesProvider } from './src/context/NotesContext';

export default function App() {
  return (
    <AuthProvider>
      <NotesProvider>
        <AppNavigator />
      </NotesProvider>
    </AuthProvider>
  );
}
