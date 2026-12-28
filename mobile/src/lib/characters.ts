import characters from '../data/characters.json';

export type Character = (typeof characters)[number];

export function getCharacterById(id: string | number): Character | undefined {
  return characters.find(character => character.id === Number(id));
}

export function getCharacterAccent(gameId: number): string {
  return gameId === 1 ? '#70BDE8' : '#8EAD80';
}
