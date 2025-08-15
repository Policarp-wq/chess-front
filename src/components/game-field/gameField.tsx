import { useEffect, useRef, useState } from 'react';
import {
  ChessBoard,
  type AvailableMovesRequest,
  type ChessColors,
  type ChessLocation,
  type GameState,
  type PlayerMoveInfo,
  type User,
} from '../../types/types';
import { PlayerInfo } from '../player-info/playerInfo';
import * as signalR from '@microsoft/signalr';
import { Board } from '../board/board';
import { GameEntry, type IGameInfo } from '../game-entry/gameEntry';

interface CurrentGame {
  board: ChessBoard;
  playerId: number;
  gameId: string;
  side: ChessColors | null;
  currentTurn: ChessColors;
  token: string;
}

export type TGameFieldProps = {
  user: User;
};

function getSide(state: GameState | null, user: User): ChessColors | null {
  if (state === null) return null;
  let side: ChessColors | null;
  if (state.player1.id == +user.id!) {
    side = state.player1.chessSide;
  } else if (state.player2.id == +user.id!) {
    side = state.player2.chessSide;
  } else side = null;
  return side;
}

export const GameField = ({ user }: TGameFieldProps) => {
  let connection = useRef<null | signalR.HubConnection>(null);
  const [game, setGame] = useState<CurrentGame | null>(null);

  function updateBoard(board: ChessBoard) {
    setGame((prev) => {
      if (!prev) return prev;
      return { ...prev, board };
    });
  }

  function handleBoardStateReceived(state: GameState) {
    const side = getSide(state, user);
    setGame((_) => {
      const onMakeMove = (from: ChessLocation, to: ChessLocation) => {
        console.log('Making move', from, to);
        connection.current?.send('makeMove', {
          gameId: state.gameId,
          playerId: user.id!,
          from,
          to,
        });
      };

      const onCellFocused = (location: ChessLocation) => {
        console.log('Cell focused', location);
        connection.current?.send('getMoves', {
          gameId: state.gameId,
          playerId: user.id!,
          from: location,
        } as AvailableMovesRequest);
      };
      return {
        board: new ChessBoard(state.board, onMakeMove, onCellFocused, (board) => {
          updateBoard(board);
        }),
        gameId: state.gameId,
        playerId: user.id!,
        side,
        currentTurn: state.turn,
        token: user.token!,
      };
    });
  }

  useEffect(() => {
    connection.current = new signalR.HubConnectionBuilder()
      .withUrl('http://localhost:5127/chessHub', { accessTokenFactory: () => user.token! })
      .withAutomaticReconnect()
      .build();
    const handleReceiveGameInviteCode = (code: string) => {
      alert(`Game invite code is: ${code}`);
    };
    const handleJoinedGame = (state: GameState) => {
      alert('Joined game');
      handleBoardStateReceived(state);
    };
    const handleGameCreated = (state: GameState) => {
      alert('Game created');
      handleBoardStateReceived(state);
    };
    const handleGameResumed = (state: GameState) => {
      alert('Resumed game');
      handleBoardStateReceived(state);
    };
    const handleGamePaused = () => {
      alert('Paused');
    };
    const handleBoardUpdated = (state: GameState) => {
      console.log('Updated');
      handleBoardStateReceived(state);
    };
    const handleReceiveMoves = (locations: ChessLocation[]) => {
      console.log('Received moves', locations);
      setGame((prev) => {
        if (!prev) return prev;
        prev.board?.target(locations);
        return prev;
      });
    };
    connection.current
      .start()
      .then(() => {
        connection.current?.on('receiveGameInviteCode', handleReceiveGameInviteCode);
        connection.current?.on('joinedGame', handleJoinedGame);
        connection.current?.on('gameCreated', handleGameCreated);
        connection.current?.on('gameResumed', handleGameResumed);
        connection.current?.on('gamePaused', handleGamePaused);
        connection.current?.on('updateBoard', handleBoardUpdated);
        connection.current?.on('receiveMoves', handleReceiveMoves);
      })
      .catch((err) => console.error(err));
    console.log('Connection started');
    return () => {
      connection.current?.off('receiveGameInviteCode', handleReceiveGameInviteCode);
      connection.current?.off('joinedGame', handleJoinedGame);
      connection.current?.off('gameCreated', handleGameCreated);
      connection.current?.off('gameResumed', handleGameResumed);
      connection.current?.off('gamePaused', handleGamePaused);
      connection.current?.off('updateBoard', handleBoardUpdated);
      connection.current?.off('receiveMoves', handleReceiveMoves);
      connection.current?.stop();
      console.log('Connection stopped');
    };
  }, []);
  const handleCreateGame = () => {
    console.log('Creating new game request');
    connection.current?.send('createNewGameRequest');
  };
  const handleJoinGame = (gameId: string) => {
    console.log('Joining new game');
    connection.current?.send('joinNewGame', gameId);
  };

  return (
    <>
      <div className='flex flex-col gap-2 w-max min-w-[1000px] m-4'>
        <GameEntry onJoinGame={handleJoinGame} onCreateGame={handleCreateGame} />
        <PlayerInfo playerId={user.id!} gameSide={game?.side ?? null} />
        <div className='flex flex-row w-[100%] justify-center items-center'>
          {game && <Board currentTurn={game.currentTurn} board={game.board} />}
        </div>
      </div>
    </>
  );
};
