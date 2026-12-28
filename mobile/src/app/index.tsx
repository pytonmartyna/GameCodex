import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { useCharacters } from '@/context/CharacterContext';

export default function HomeScreen() {
  const router = useRouter();

  const {
    characters,
    loading,
    error,
    source,
    getCharacterImageUri,
  } = useCharacters();

  if (loading && characters.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <ActivityIndicator size="large" color="#70BDE8" />
          <Text style={{ color: '#A8B4C3', marginTop: 16 }}>
            Loading character archive...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error && characters.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            padding: 24,
          }}
        >
          <Text
            style={{
              color: '#FFFFFF',
              fontSize: 20,
              fontWeight: '700',
              textAlign: 'center',
            }}
          >
            Archive unavailable
          </Text>
          <Text
            style={{
              color: '#A8B4C3',
              textAlign: 'center',
              marginTop: 12,
            }}
          >
            Connect to the internet to download characters
            for the first time.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={characters}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.subtitle}>
              CHARACTER ARCHIVE
            </Text>

            <Text style={styles.title}>
              GAME CODEX
            </Text>

            <Text style={styles.description}>
              Explore {characters.length} characters
              across two worlds.
            </Text>

            <Text
              style={{
                color:
                  source === 'cache'
                    ? '#E1B86A'
                    : '#8EAD80',
                fontSize: 12,
                marginTop: 12,
              }}
            >
              {source === 'cache'
                ? '● Using saved character data'
                : '● Character data loaded from internet'}
            </Text>
          </View>
        }
        renderItem={({ item }) => {
          const isGodOfWar = item.gameId === 1;

          const accentColor = isGodOfWar
            ? '#70BDE8'
            : '#8EAD80';

          return (
            <Pressable
              onPress={() =>
                router.push({
                  pathname: '/characters/[id]',
                  params: { id: String(item.id) },
                })
              }
              style={({ pressed }) => [
                styles.card,
                { borderColor: accentColor },
                pressed && {
                  opacity: 0.75,
                  transform: [{ scale: 0.98 }],
                },
              ]}
            >
              <Image
                source={{ uri: getCharacterImageUri(item) }}
                style={styles.image}
                resizeMode="contain"
              />

              <View style={styles.cardContent}>
                <Text style={styles.characterName}>
                  {item.name}
                </Text>

                <Text
                  style={[
                    styles.gameLabel,
                    { color: accentColor },
                  ]}
                >
                  {isGodOfWar
                    ? 'GOD OF WAR'
                    : 'THE LAST OF US'}
                </Text>
              </View>
            </Pressable>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#10151C',
  },

  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },

  header: {
    paddingTop: 32,
    paddingBottom: 28,
  },

  subtitle: {
    color: '#A8B4C3',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 3,
    marginBottom: 12,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '800',
    letterSpacing: 2,
  },

  description: {
    color: '#A8B4C3',
    fontSize: 14,
    marginTop: 12,
  },

  row: {
    gap: 12,
    marginBottom: 16,
  },

  card: {
    flex: 1,
    minWidth: 0,
    backgroundColor: '#19212C',
    borderWidth: 1.5,
    borderRadius: 14,
    overflow: 'hidden',
  },

  image: {
    width: '100%',
    height: 190,
    backgroundColor: '#283240',
  },

  cardContent: {
    padding: 12,
  },

  characterName: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 6,
  },

  gameLabel: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1,
  },
});
