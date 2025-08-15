import { useState } from "react";

export type TGameEntryProps = {
    onJoinGame: (gameId: string) => void,
    onCreateGame: () => void;
}
export interface IGameInfo{
    gameId: string,
    playerId: string
}

export const GameEntry = ({onCreateGame, onJoinGame} : TGameEntryProps) => {
    const [gameId, setGameId] = useState<string>("");
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setGameId(e.target.value);
    };
    const handleCreateGame = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        onCreateGame();
    };
    const handleJoinGame = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        onJoinGame(gameId);
    };

    return (
        <div className="flex flex-col gap-2 text-[1.5rem] w-[100%] border-[1px] border-yellow-500 p-2">
            <input value={gameId} onChange={handleInputChange}/>
            <div className="flex flex-row justify-between">
                <button onClick={handleCreateGame} className="w-[35%]">Create game</button>
                <button onClick={handleJoinGame} disabled={gameId.length == 0} className="w-[35%]">Join game</button>
            </div>
        </div>
    )
}