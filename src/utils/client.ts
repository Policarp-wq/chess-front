import axios, { type AxiosResponse } from 'axios'
export interface IClient{
    get(url: string): Promise<object>;
    post(url: string, data: object): Promise<object>;
}
export class Client implements IClient{
    private _baseUrl: string
    constructor(baseUrl: string) {
        this._baseUrl = baseUrl;
    }
    protected handleResponse(response: Promise<AxiosResponse>): Promise<object>{
        return response.catch(error => Promise.reject(error))
            .then(res => Promise.resolve(res.data));
    }
    public get(url: string){
        const path = this._baseUrl + url;
        const response = axios.get(path)
        return this.handleResponse(response);
    }
    public post(url: string, data: object){
        const path = this._baseUrl + url;
        const response = axios.post(path, data)
        return this.handleResponse(response);
    }
}

export const client = new Client("http://localhost:5127/");