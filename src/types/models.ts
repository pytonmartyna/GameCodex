interface Game{
    id: number,
    title: string, 
    producedBy: Array<string>,
    imageUrl: string
}

interface Family{
    [family: string]: Array<string>
}

interface Lore{
    background: string, 
    role: string
}

interface Skill{
    name: string, 
    description: string
}

interface Abilities{
    specialization: string,
    description: string,
    skills: Array<Skill>
}

type LifeStatus = "alive" | "deceased";

interface Character{
    id: number,
    gameId: number,
    imageUrl: string,
    name: string,
    origin: string,
    height: string,
    age: string,
    familyMembers: Family,
    allies: Array<string>,
    enemies: Array<string>,
    personality: string,
    voicedBy: string, 
    lifeStatus: LifeStatus,
    playable: boolean,
    lore: Lore,
    abilities: Abilities
}