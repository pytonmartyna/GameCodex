import * as fs from 'node:fs/promises';

async function getGames(){
    try{
        const games_json = await fs.readFile("C:/Users/mchod/Desktop/GameCodex/data/games.json", 'utf8')
        const games = JSON.parse(games_json);
        return games;
    }catch(error){
        if(error instanceof Error){
            console.error("An error has occurred while accessing the file: ", error.message);
        }else{
            console.error("An unexpected error occurred", String(error));
        }
    }
}

async function getGame(id: number){
    try{
        const games = await getGames();
        const game = games.find((game)=>game.id===id);
        if(game===undefined){
            console.error("Game with a given ID does not exist.");
        }else{
            return game;
        }
    }catch(error){
        if(error instanceof Error){
            console.error("An error occurred while accessing game with given ID: ", error.message);
        }else{
            console.error("An unexpected error occurred", String(error));
        }
    } 
}

// const games = await getGames();
// console.log(games["id"]);
const game = await getGame(1);
console.log(game);



