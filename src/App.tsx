import { useEffect, useRef, useState, type FormEvent } from "react"

import * as signalR from "@microsoft/signalr"
import { ChessBoard, type ChessColors, type AvailableMovesRequest, type ChessLocation, type GameState, type User, type PlayerMoveInfo } from "./types/types";
import { Board } from "./components/board/board";
import { GameEntry, type IGameInfo } from "./components/game-entry/gameEntry";
import { PlayerInfo } from "./components/player-info/playerInfo";

interface CurrentGame{
  board?: ChessBoard,
  playerId: string,
  gameId: string,
  side?: ChessColors
}

function App() {
  let connection = useRef<null|signalR.HubConnection>(null);
  const [game, setGame] = useState<CurrentGame>({
    gameId: "",
    playerId: ""
  }); 
  
  function updateBoard(prevBoard: ChessBoard) {
    console.log("Updating board");
    setGame(prev => {
      return {
        ...prev
      };
    })
      
  }
  function receiveBoardState(state: GameState) {
    setGame(prev => {
      let side: ChessColors | undefined;
      if (state.player1.id == +prev.playerId) {
        side = state.player1.chessSide;
      }
      else if (state.player2.id == +prev.playerId) {
        side = state.player2.chessSide;
      }
      else side = undefined;
      return {
        ...prev,
        board: new ChessBoard(state.board, onMakeMove, onCellFocused, (board) => {updateBoard(board)}),
        side,
      };
    }
    );
  
}

  useEffect(() => {
    connection.current = new signalR.HubConnectionBuilder()
      .withUrl("http://localhost:5127/chessHub")
      .withAutomaticReconnect()
      .build();

    connection.current.start().then(() => {
      connection.current?.on("receiveGameInviteCode", (code: string) => {
        alert(`Game invite code: ${code}`);
      });
      connection.current?.on("joinedGame", (state: GameState) => {
        receiveBoardState(state);
      });
      connection.current?.on("updateBoard", (state: GameState) => {
        receiveBoardState(state);
      });
      connection.current?.on("receiveMoves", (locations: ChessLocation[]) => {
        console.log("Received moves", locations);
        setGame(prev => {
          prev.board?.target(locations);
          return prev;
        });
      });
    }).catch(err => console.error(err));
  }, []);

  const createGame = (playerId: string) => {
    setGame(prev => ({...prev, playerId}));
    connection.current?.send("createGame", { id: +playerId, name: "A" } as User);
  };
  const joinGame = (gameInfo: IGameInfo): void => {
    setGame(prev => ({...prev, gameId: gameInfo.gameId, playerId: gameInfo.playerId}));
    connection.current?.send("joinGame", gameInfo.gameId, { id: +gameInfo.playerId, name: "B" } as User);
  };
  const onMakeMove = (from: ChessLocation, to: ChessLocation) => {
    console.log("Making move", from, to);
    connection.current?.send("makeMove", { gameId: game.gameId, playerId: +game.playerId, from, to } as PlayerMoveInfo);
  };

  const onCellFocused = (location: ChessLocation) => {
    console.log("Cell focused", location);
    connection.current?.send("getMoves", { gameId: game.gameId, playerId: +game.playerId, from: location } as AvailableMovesRequest);
  }

  return (
    <div className="flex flex-row text-[2rem] bg-slate-500 min-h-[100vh]">
      <div className="flex flex-col gap-2 w-max min-w-[1000px] m-4">
        <PlayerInfo playerId={+game.playerId} gameSide={game.side} />
        <GameEntry onCreateGame={createGame} onJoinGame={joinGame} />
      </div>
      <div className="flex flex-row w-[100%] justify-center items-center">
        {game.board && <Board board={game.board} />}
      </div>
      
    </div>
  );
}

export default App
