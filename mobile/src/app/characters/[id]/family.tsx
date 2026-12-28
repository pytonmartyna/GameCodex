import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { getCharacterAccent } from '@/lib/characters';
import { useCharacters } from '@/context/CharacterContext';


export default function FamilyScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getCharacterById, loading } = useCharacters();
  const character = getCharacterById(id);

  if (loading && !character) {
    return (
      <Text style={styles.title}>
        Loading character...
      </Text>
    );
  }

  if (!character) {
    return (
      <Text style={styles.title}>
        Character not found
      </Text>
    );
  }

  const accentColor = getCharacterAccent(character.gameId);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={[styles.caption, { color: accentColor }]}>
        FAMILY & RELATIONSHIPS
      </Text>

      <Text style={styles.title}>{character.name}</Text>

      {(Object.entries(character.familyMembers) as [string, string[]][]).map(
        ([category, members]) => {
          const familyMembers: string[] = members;

          return (
            <View key={category} style={styles.card}>
              <Text style={styles.heading}>{category}</Text>

              {familyMembers.length === 0 ? (
                <Text style={styles.member}>
                  No known members
                </Text>
              ) : (
                familyMembers.map((member, index) => (
                  <Text key={index} style={styles.member}>
                    • {member}
                  </Text>
                ))
              )}
            </View>
          );
        }
      )}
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
    borderColor: '#303C4B',
    borderWidth: 1,
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '700',
    marginBottom: 12,
  },
  member: {
    color: '#B4C0CE',
    fontSize: 15,
    lineHeight: 26,
  },
});
