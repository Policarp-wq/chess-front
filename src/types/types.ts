export interface UserRequestData{
    id: number,
    login: string,
    token: string
}

export interface User {
    id?: number,
    login: string,
    password: string,
    token?: string
}
export type ChessColors = 
    'White' |
    "Black"
;
export type ChessPieceNames = 
    "Pawn" |
    "Rook" |
    "Bishop" |
    "Knight" |
    "Queen" |
    "King" 
;

export interface ChessPiece{
    color: ChessColors,
    name: ChessPieceNames
}
export interface ChessLocation {
    x: number,
    y: number
}
export interface BoardCellDTO{
    location: ChessLocation,
    piece: ChessPiece | null,
}
export interface BoardCell{
    location: ChessLocation,
    piece: ChessPiece | null,
    focused: boolean
    targeted: boolean
}
export interface ChessBoardDTO {
    cells: BoardCellDTO[][]
}
export class ChessBoard {
    cells: BoardCell[][]
    focusedCell: ChessLocation | null = null;
    onMakeMove: (from: ChessLocation, to: ChessLocation) => void;
    onCellFocused: (location: ChessLocation) => void;
    onBoardUpdated: (board: ChessBoard) => void;

    constructor(board: ChessBoardDTO, onMakeMove: (from: ChessLocation, to: ChessLocation) => void,
         onCellFocused: (location: ChessLocation) => void, onBoardUpdated: (board: ChessBoard) => void){
        this.onMakeMove = onMakeMove;
        this.onCellFocused = onCellFocused;
        this.onBoardUpdated = onBoardUpdated;
        this.cells = [];
        for(let i = 0; i < board.cells.length; ++i){
            let row: BoardCell[] = [];
            for(let j = 0; j < board.cells[i].length; ++j){
                row.push({...board.cells[i][j], focused: false, targeted: false});
            }
            this.cells.push(row);
        }
    }
    public getCopy(): ChessBoard {
        return {
            ...this
        };
    }
    public getCell(location: ChessLocation): BoardCell {
        return this.cells[location.y][location.x];
    }
        public setFocusedCell(location: ChessLocation){
        if(this.focusedCell != null){
            this.getCell(this.focusedCell).focused = false;
        }
        this.focusedCell = location;
        this.getCell(location).focused  = true;

        this.onBoardUpdated(this);
        this.onCellFocused(this.focusedCell);
    }
    public clearFocusedCell(){
        if(!this.focusedCell)
            return;
        this.getCell(this.focusedCell).focused = false;
        this.resetCellTargets();
        this.focusedCell = null;
        this.onBoardUpdated(this);
        console.log("Focused cell cleared");
    }

    public selectCell(location: ChessLocation){
        const cell = this.getCell(location);
        console.log("Selected cell", location, cell);
        if(cell.focused)
            this.clearFocusedCell();
        else if(cell.targeted){
            this.onMakeMove(this.focusedCell as ChessLocation, location);
        }
        else{
            this.setFocusedCell(location);
        }
    }

    public resetCellTargets(){
        for(let i = 0; i < this.cells.length; ++i){
            for(let j = 0; j < this.cells[i].length; ++j){
                this.cells[i][j].targeted = false;
            }
        }
        console.log("Cell targets reset");
        this.onBoardUpdated(this);
    }
    public target(locations: ChessLocation[]){
        this.resetCellTargets();
        locations.forEach(l => {
            this.cells[l.y][l.x].targeted = true;
      });
      console.log("Cell targets set");
      this.onBoardUpdated(this);
    }
}

export interface Player {
    id: number,
    name: string,
    chessSide: ChessColors,
    owns: ChessPiece[]
}
export interface GameState{
    board: ChessBoardDTO,
    currentPlayerId: number,
    player1: Player,
    player2: Player
}

export interface AvailableMovesRequest{
    gameId: string,
    playerId: number,
    from: ChessLocation
}
export interface PlayerMoveInfo{
    gameId: string,
    playerId: number,
    from: ChessLocation,
    to: ChessLocation
}