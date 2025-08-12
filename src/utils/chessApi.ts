import { client, type IClient } from "./client";
export interface UserInfo{
    login: string,
    password: string
}
export interface IChessApi{
    registerUser(info: UserInfo): Promise<object>
    loginUser(info: UserInfo): Promise<object>
}
export class ChessApi implements IChessApi{
    private _client: IClient;

    constructor(client: IClient) {
        this._client = client;
    }
    public registerUser(info: UserInfo){
        return this._client.post("users/register", info);
    }
    public loginUser(info: UserInfo){
        return this._client.post("users/login", info);
    }
}

export const chessApi = new ChessApi(client);