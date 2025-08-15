import type { BoardCell as BoardCellType, ChessBoard, ChessColors, ChessLocation } from '../../types/types';
import { BoardCell } from '../boardCell/boardCell';
export type TBoardProps = {
  board: ChessBoard;
  currentTurn: ChessColors;
};
export const Board = ({ board, currentTurn: gameSide }: TBoardProps) => {
  const cells: BoardCellType[] = [];
  board.cells.forEach((r) => r.forEach((c) => cells.push(c)));
  const handleCellSelected = (location: ChessLocation) => {
    board.selectCell(location);
  };
  return (
    <div>
      <div className='flex flex-row gap-4'>
        <p>Current turn </p>
        <div
          className={
            (gameSide == 'Black' ? 'bg-black' : 'bg-white') + ' border-[1px] border-red-800 w-[64px] h-[64px]'
          }></div>
      </div>
      <ul className='w-max grid gap-0 grid-cols-8 grid-rows-8 border-[12px] border-double border-orange-950'>
        {cells.map((c, ind) => (
          <BoardCell key={ind} cellInfo={c} onCellSelected={handleCellSelected} />
        ))}
      </ul>
    </div>
  );
};
