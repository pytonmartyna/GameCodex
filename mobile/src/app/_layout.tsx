import { CharacterProvider } from '@/context/CharacterContext';
import { LastScreenTracker } from '@/components/LastScreenTracker';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <CharacterProvider>
      <StatusBar style="light" />

      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#10151C' },
          headerTintColor: '#FFFFFF',
          headerShadowVisible: false,
          contentStyle: { backgroundColor: '#10151C' },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen
          name="index"
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="characters/[id]/index"
          options={{ title: 'Character Profile' }}
        />

        <Stack.Screen
          name="characters/[id]/family"
          options={{ title: 'Family' }}
        />

        <Stack.Screen
          name="characters/[id]/lore"
          options={{ title: 'Lore' }}
        />

        <Stack.Screen
          name="characters/[id]/abilities"
          options={{ title: 'Abilities' }}
        />
      </Stack>

      <LastScreenTracker />
    </CharacterProvider>
  );
}

