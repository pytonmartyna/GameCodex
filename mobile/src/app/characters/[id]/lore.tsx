import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { getCharacterAccent } from '@/lib/characters';
import { useCharacters } from '@/context/CharacterContext';

export default function LoreScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getCharacterById, loading } = useCharacters();
  const character = getCharacterById(id);

  if (!character) {
    return <Text style={styles.title}>Character not found</Text>;
  }

  const accentColor = getCharacterAccent(character.gameId);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={[styles.caption, { color: accentColor }]}>
        CHARACTER LORE
      </Text>

      <Text style={styles.title}>{character.name}</Text>

      <View style={styles.card}>
        <Text style={styles.heading}>Background</Text>
        <Text style={styles.body}>
          {character.lore.background}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>Role</Text>
        <Text style={styles.body}>
          {character.lore.role}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#10151C' },
  content: { padding: 20, paddingBottom: 48 },
  caption: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 10,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#19212C',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#303C4B',
    padding: 18,
    marginBottom: 16,
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
  },
  body: {
    color: '#B4C0CE',
    fontSize: 15,
    lineHeight: 25,
  },
});
