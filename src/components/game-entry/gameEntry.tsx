import { useState } from "react";

export type TGameEntryProps = {
    onJoinGame: (info: IGameInfo) => void,
    onCreateGame: (playerId: string) => void;
}
export interface IGameInfo{
    gameId: string,
    playerId: string
}

export const GameEntry = ({onCreateGame, onJoinGame} : TGameEntryProps) => {
    const [game, setGame] = useState<IGameInfo>({
        gameId: "",
        playerId: ""
    });
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        if(name == "playerId" && isNaN(+value)) return;
        setGame(prev => ({ ...prev, [name]: value }));
    };
    const handleCreateGame = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        onCreateGame(game.playerId);
    };
    const handleJoinGame = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        onJoinGame(game);
    };

    return (
         <div className="flex flex-col gap-2 text-[1.5rem] w-[100%] border-[1px] border-yellow-500 p-2">
          <h1 className="text-[2rem] ">{game.gameId.length > 0 ? game.gameId : "No Game ID"}</h1>
          <form onSubmit={handleCreateGame} className="flex flex-row justify-between">
            <input type="text" name="playerId" className="border-[1px] border-gray-500" value={game.playerId} onChange={handleInputChange} />
            <button className="bg-gray-500 border-[1px] border-yellow-500 p-1" type="submit">Send</button>
          </form>
          <form onSubmit={handleJoinGame} className="flex flex-row justify-between">
            <input type="text" name="gameId" className="border-[1px] border-gray-500" value={game.gameId} onChange={handleInputChange} />
            <button className="bg-gray-500 border-[1px] border-yellow-500 p-1" type="submit">Join</button>
          </form>
        </div>
    )
}