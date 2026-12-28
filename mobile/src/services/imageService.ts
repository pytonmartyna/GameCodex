import { Directory, File, Paths } from 'expo-file-system';
import type { Character } from '@/lib/characters';

const imageDirectory = new Directory(
  Paths.document,
  'gamecodex-images'
);

function getImageFile(character: Character): File {
  let hash = 0;

  for (const char of character.imageUrl) {
    hash = (hash * 31 + char.charCodeAt(0)) | 0;
  }

  const extension =
    character.imageUrl
      .split('?')[0]
      .match(/\.(jpg|jpeg|png|webp|gif)$/i)?.[1]
      ?.toLowerCase() ?? 'jpg';

  return new File(
    imageDirectory,
    `${character.id}-${hash >>> 0}.${extension}`
  );
}

export function getCachedImageUri(
  character: Character
): string | null {
  const file = getImageFile(character);

  return file.exists ? file.uri : null;
}

export async function cacheCharacterImage(
  character: Character
): Promise<string> {
  const file = getImageFile(character);

  if (file.exists && file.size > 0) {
    return file.uri;
  }

  imageDirectory.create({
    idempotent: true,
    intermediates: true,
  });

  if (file.exists) {
    file.delete();
  }

  const downloadedFile = await File.downloadFileAsync(
    character.imageUrl,
    file
  );

  if (!downloadedFile.exists || downloadedFile.size === 0) {
    throw new Error(
      `Could not download image for ${character.name}`
    );
  }

  return downloadedFile.uri;
}
