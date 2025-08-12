import { useEffect, useRef, useState } from "react";
import { ChessBoard, type AvailableMovesRequest, type ChessColors, type ChessLocation, type GameState, type PlayerMoveInfo, type User } from "../../types/types";
import { PlayerInfo } from "../player-info/playerInfo";
import * as signalR from "@microsoft/signalr"
import { Board } from "../board/board";
import type { IGameInfo } from "../game-entry/gameEntry";

interface CurrentGame{
  board?: ChessBoard,
  playerId: number,
  gameId: string,
  side?: ChessColors,
  token: string
}

export type TGameFieldProps = {
    user: User
}

export const GameField = ({user} : TGameFieldProps) => {
    let connection = useRef<null|signalR.HubConnection>(null);
    const [game, setGame] = useState<CurrentGame>({
    gameId: "",
    playerId: user.id!,
    token: user.token!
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
        const onMakeMove = (from: ChessLocation, to: ChessLocation) => {
        console.log("Making move", from, to);
        connection.current?.send("makeMove", { gameId: prev.gameId, playerId: +prev.playerId, from, to } as PlayerMoveInfo);
      };

   const onCellFocused = (location: ChessLocation) => {
    console.log("Cell focused", location);
    connection.current?.send("getMoves", { gameId: prev.gameId, playerId: +prev.playerId, from: location } as AvailableMovesRequest);
  }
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
      .withUrl("http://localhost:5127/chessHub", {accessTokenFactory: () => game.token})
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
    return (
        <>
            <div className="flex flex-col gap-2 w-max min-w-[1000px] m-4">
            <PlayerInfo playerId={game.playerId} gameSide={game.side} />
        </div>
        <div className="flex flex-row w-[100%] justify-center items-center">
            {game.board && <Board board={game.board} />}
        </div>
        </>
       
    )
}