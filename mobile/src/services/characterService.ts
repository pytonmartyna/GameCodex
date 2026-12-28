import AsyncStorage from '@react-native-async-storage/async-storage';

import type { Character } from '@/lib/characters';

const CHARACTERS_URL =
  'https://raw.githubusercontent.com/pytonmartyna/GameCodex/main/data/characters.json';

const CACHE_KEY = 'gamecodex_characters_v1';

export type CharacterLoadResult = {
  characters: Character[];
  source: 'internet' | 'cache';
};

function isCharacter(value: unknown): value is Character {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const item = value as Record<string, unknown>;

  return (
    Object.keys(item).length >= 10 &&
    typeof item.id === 'number' &&
    typeof item.gameId === 'number' &&
    typeof item.name === 'string' &&
    typeof item.imageUrl === 'string' &&
    item.imageUrl.startsWith('https://') &&
    typeof item.origin === 'string' &&
    typeof item.playable === 'boolean' &&
    typeof item.lore === 'object' &&
    item.lore !== null &&
    !Array.isArray(item.lore) &&
    typeof item.abilities === 'object' &&
    item.abilities !== null &&
    !Array.isArray(item.abilities) &&
    typeof item.familyMembers === 'object' &&
    item.familyMembers !== null &&
    !Array.isArray(item.familyMembers) &&
    Array.isArray(item.allies) &&
    Array.isArray(item.enemies)
  );
}

function parseCharacters(data: unknown): Character[] {
  if (
    !Array.isArray(data) ||
    data.length < 10 ||
    !data.every(isCharacter)
  ) {
    throw new Error('Invalid character JSON structure');
  }

  return data;
}

export async function getCachedCharacters(): Promise<Character[] | null> {
  const savedData = await AsyncStorage.getItem(CACHE_KEY);

  if (savedData === null) {
    return null;
  }

  try {
    return parseCharacters(JSON.parse(savedData));
  } catch {
    console.warn('Saved character data is invalid.');
    return null;
  }
}

async function fetchCharacters(): Promise<Character[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(CHARACTERS_URL, {
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const json: unknown = await response.json();

    return parseCharacters(json);
  } finally {
    clearTimeout(timeout);
  }
}

export async function loadCharacters(): Promise<CharacterLoadResult> {
  try {
    const characters = await fetchCharacters();

    try {
      await AsyncStorage.setItem(
        CACHE_KEY,
        JSON.stringify(characters)
      );
    } catch (error) {
      console.warn('Could not save character cache:', error);
    }

    return {
      characters,
      source: 'internet',
    };
  } catch (error) {
    console.warn('Internet data unavailable:', error);

    const cachedCharacters = await getCachedCharacters();

    if (cachedCharacters !== null) {
      return {
        characters: cachedCharacters,
        source: 'cache',
      };
    }

    throw new Error(
      'Could not load characters. No internet connection or saved data.'
    );
  }
}
