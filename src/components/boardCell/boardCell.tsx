import {type BoardCell as BoardCellType, type ChessLocation } from "../../types/types";
import { toStyle } from "../models/utils";
export type TBoardCellProps = {
    cellInfo: BoardCellType,
    onCellSelected: (location: ChessLocation) => void
}

export const BoardCell = ({cellInfo, onCellSelected} : TBoardCellProps) => {
  const config = {
    color: (cellInfo.location.x + cellInfo.location.y) % 2 == 0 ? "bg-orange-700" : "bg-yellow-400",
    size: "w-[92px] h-[92px]",
    border: "",
    text: (cellInfo.piece?.color === "Black" ? "text-black" : "text-white") + " text-[1.25rem] font-bold flex justify-center items-center"
  }
  if(cellInfo.focused) 
    config.border = "border-[3px] border-dashed border-green-500";
  if(cellInfo.targeted) {
    config.text += " text-red-500";
    config.border = "border-[3px] border-dashed border-blue-500";
  }
  const style = toStyle(config)

  return <div onClick={() => {
    onCellSelected(cellInfo.location)
  }} 
    className={style}>{cellInfo.piece ? cellInfo.piece.name : ""}</div>;
    // className={style}>{cellInfo.piece?.color}</div>;
};