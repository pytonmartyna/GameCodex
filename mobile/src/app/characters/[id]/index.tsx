import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getCharacterAccent } from '@/lib/characters';
import { useCharacters } from '@/context/CharacterContext';


export default function CharacterDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const {
    getCharacterById,
    getCharacterImageUri,
    loading,
  } = useCharacters();
  const character = getCharacterById(id);

  if (loading && !character) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Loading character...</Text>
      </View>
    );
  }

  if (!character) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Character not found</Text>
      </View>
    );
  }

  const accentColor = getCharacterAccent(character.gameId);

  
  function openSection(section: 'family' | 'lore' | 'abilities') {
    const paths = {
      family: '/characters/[id]/family',
      lore: '/characters/[id]/lore',
      abilities: '/characters/[id]/abilities',
    } as const;

    router.push({
      pathname: paths[section],
      params: { id: String(character!.id) },
    });
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.portraitFrame, { borderColor: accentColor }]}>
          <Image
            source={{ uri: getCharacterImageUri(character) }}
            style={styles.portrait}
            resizeMode="contain"
          />
        </View>

        <Text style={[styles.gameLabel, { color: accentColor }]}>
          {character.gameId === 1
            ? 'GOD OF WAR RAGNARÖK'
            : 'THE LAST OF US PART II'}
        </Text>

        <Text style={styles.title}>{character.name}</Text>
        <Text style={styles.personality}>{character.personality}</Text>

        <View style={styles.infoCard}>
          <InfoRow label="Origin" value={character.origin} />
          <InfoRow label="Age" value={character.age} />
          <InfoRow label="Height" value={character.height} />
          <InfoRow label="Voiced by" value={character.voicedBy} />
          <InfoRow label="Life status" value={character.lifeStatus} />
          <InfoRow
            label="Playable"
            value={character.playable ? 'Yes' : 'No'}
          />
        </View>

        <Text style={styles.sectionTitle}>Allies</Text>
        <Text style={styles.bodyText}>
          {character.allies.length
            ? character.allies.join(' • ')
            : 'No known allies'}
        </Text>

        <Text style={styles.sectionTitle}>Enemies</Text>
        <Text style={styles.bodyText}>
          {character.enemies.length
            ? character.enemies.join(' • ')
            : 'No known enemies'}
        </Text>

        <Text style={styles.sectionTitle}>Explore character</Text>

        <SectionButton
          title="Family"
          description="Family members and relationships"
          accentColor={accentColor}
          onPress={() => openSection('family')}
        />

        <SectionButton
          title="Lore"
          description="Background and role in the story"
          accentColor={accentColor}
          onPress={() => openSection('lore')}
        />

        <SectionButton
          title="Abilities"
          description="Specialization and individual skills"
          accentColor={accentColor}
          onPress={() => openSection('abilities')}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

function SectionButton({
  title,
  description,
  accentColor,
  onPress,
}: {
  title: string;
  description: string;
  accentColor: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.sectionButton,
        { borderLeftColor: accentColor },
        pressed && { opacity: 0.7 },
      ]}
    >
      <View style={{ flex: 1 }}>
        <Text style={styles.buttonTitle}>{title}</Text>
        <Text style={styles.buttonDescription}>{description}</Text>
      </View>
      <Text style={[styles.arrow, { color: accentColor }]}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#10151C',
  },
  content: {
    padding: 20,
    paddingBottom: 48,
  },
  portraitFrame: {
    height: 330,
    borderWidth: 1.5,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#253040',
    marginBottom: 22,
  },
  portrait: {
    width: '100%',
    height: '100%',
  },
  gameLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 8,
  },
  title: {
    fontSize: 32,
    color: '#FFFFFF',
    fontWeight: '800',
    marginBottom: 8,
  },
  personality: {
    fontSize: 15,
    color: '#A8B4C3',
    lineHeight: 23,
    marginBottom: 24,
  },
  infoCard: {
    backgroundColor: '#19212C',
    borderColor: '#303C4B',
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
    paddingVertical: 13,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#394656',
  },
  infoLabel: {
    color: '#8E9DB0',
    fontSize: 13,
  },
  infoValue: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'right',
    flex: 1,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '700',
    marginTop: 24,
    marginBottom: 10,
  },
  bodyText: {
    color: '#B4C0CE',
    fontSize: 14,
    lineHeight: 23,
  },
  sectionButton: {
    backgroundColor: '#19212C',
    borderLeftWidth: 3,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  buttonTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  buttonDescription: {
    color: '#8E9DB0',
    fontSize: 12,
    marginTop: 5,
  },
  arrow: {
    fontSize: 30,
  },
});
