import type { BoardCell as BoardCellType, ChessBoard, ChessLocation } from "../../types/types";
import { BoardCell } from "../boardCell/boardCell";
export type TBoardProps = {
    board: ChessBoard,
}
export const Board = ({board}: TBoardProps) =>{
    const cells: BoardCellType[] = [];
    board.cells.forEach(r => r.forEach(c => cells.push(c)));
    const handleCellSelected = (location: ChessLocation) => {
        board.selectCell(location);
    }
    return (
        <ul className="w-max grid gap-0 grid-cols-8 grid-rows-8 border-[12px] border-double border-orange-950">
            {cells.map((c, ind) => <BoardCell key={ind} cellInfo={c} onCellSelected={handleCellSelected}/>)}
        </ul>
    )
}