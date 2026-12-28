import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { getCharacterAccent } from '@/lib/characters';
import { useCharacters } from '@/context/CharacterContext';

export default function AbilitiesScreen() {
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
        COMBAT & SKILLS
      </Text>

      <Text style={styles.title}>{character.name}</Text>

      <Text style={styles.heading}>Specialization</Text>
      <Text style={styles.specialization}>
        {character.abilities.specialization}
      </Text>

      <Text style={styles.description}>
        {character.abilities.description}
      </Text>

      <Text style={styles.heading}>Skills</Text>

      {character.abilities.skills.map((skill, index) => (
        <View
          key={`${skill.name}-${index}`}
          style={[styles.skillCard, { borderLeftColor: accentColor }]}
        >
          <Text style={styles.skillNumber}>
            SKILL {String(index + 1).padStart(2, '0')}
          </Text>

          <Text style={styles.skillName}>{skill.name}</Text>
          <Text style={styles.skillDescription}>
            {skill.description}
          </Text>
        </View>
      ))}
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
  heading: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: '700',
    marginBottom: 12,
    marginTop: 10,
  },
  specialization: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '600',
    marginBottom: 12,
  },
  description: {
    color: '#B4C0CE',
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 26,
  },
  skillCard: {
    backgroundColor: '#19212C',
    borderLeftWidth: 3,
    padding: 18,
    borderRadius: 12,
    marginBottom: 14,
  },
  skillNumber: {
    color: '#8E9DB0',
    fontSize: 10,
    letterSpacing: 1.5,
    marginBottom: 10,
  },
  skillName: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  skillDescription: {
    color: '#B4C0CE',
    fontSize: 14,
    lineHeight: 23,
  },
});
