import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

import type { Character } from '@/lib/characters';

import {
  getCachedCharacters,
  loadCharacters,
} from '@/services/characterService';

import {
  cacheCharacterImage,
  getCachedImageUri,
} from '@/services/imageService';

type DataSource = 'internet' | 'cache' | null;

type CharacterContextType = {
  characters: Character[];
  loading: boolean;
  error: string | null;
  source: DataSource;
  getCharacterById: (id: string | number) => Character | undefined;
  getCharacterImageUri: (character: Character) => string;
};

const CharacterContext = createContext<CharacterContextType | null>(null);

export function CharacterProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [source, setSource] = useState<DataSource>(null);

  const [imageUris, setImageUris] = useState<Record<number, string>>({});

  useEffect(() => {
    let active = true;

    async function initializeCharacters() {
      try {
        const cached = await getCachedCharacters();

        if (cached && active) {
          setCharacters(cached);
          setSource('cache');
          setLoading(false);
        }
      } catch (cacheError) {
        console.warn('Character cache read failed:', cacheError);
      }

      try {
        const result = await loadCharacters();

        if (!active) return;

        setCharacters(result.characters);
        setSource(result.source);
        setError(null);

        console.log('GAME CODEX DATA SOURCE:', result.source);
        console.log('CHARACTERS LOADED:', result.characters.length);
      } catch (loadError) {
        if (!active) return;

        setError(
          loadError instanceof Error
            ? loadError.message
            : 'Could not load characters.'
        );
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void initializeCharacters();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (characters.length === 0) return;

    let active = true;

    async function prepareImages() {
      const existingImages: Record<number, string> = {};

      for (const character of characters) {
        try {
          const localUri = getCachedImageUri(character);

          if (localUri) {
            existingImages[character.id] = localUri;
          }
        } catch (imageError) {
          console.warn('Could not read cached image:', imageError);
        }
      }

      if (!active) return;

      setImageUris(existingImages);

      const missingCharacters = characters.filter(
        (character) => !existingImages[character.id]
      );

      for (let i = 0; i < missingCharacters.length; i += 4) {
        if (!active) return;

        const batch = missingCharacters.slice(i, i + 4);

        await Promise.all(
          batch.map(async (character) => {
            try {
              const localUri = await cacheCharacterImage(character);

              if (!active) return;

              setImageUris((previous) => ({
                ...previous,
                [character.id]: localUri,
              }));

              console.log('IMAGE SAVED:', character.name);
            } catch (imageError) {
              console.warn(
                'Image download failed:',
                character.name,
                imageError
              );
            }
          })
        );
      }

      if (active) {
        console.log('IMAGE CACHE PROCESS FINISHED');
      }
    }

    void prepareImages();

    return () => {
      active = false;
    };
  }, [characters]);

  function getCharacterById(id: string | number) {
    return characters.find(
      (character) => character.id === Number(id)
    );
  }

  function getCharacterImageUri(character: Character): string {
    return imageUris[character.id] ?? character.imageUrl;
  }

  return (
    <CharacterContext.Provider
      value={{
        characters,
        loading,
        error,
        source,
        getCharacterById,
        getCharacterImageUri,
      }}
    >
      {children}
    </CharacterContext.Provider>
  );
}

export function useCharacters() {
  const context = useContext(CharacterContext);

  if (!context) {
    throw new Error(
      'useCharacters must be used inside CharacterProvider'
    );
  }

  return context;
}

