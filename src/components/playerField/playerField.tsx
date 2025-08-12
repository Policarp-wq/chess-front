import { useContext, useState, type FormEventHandler, type ReactEventHandler } from "react"
import type { User } from "../../types/types"

export type TPlayerFieldProps = {
    userInfo: User,
    onLogin: (user: User) => void;
    onRegister: (user: User) => void;
}

export const PlayerField = ({userInfo, onLogin, onRegister} : TPlayerFieldProps) => {
    const [info, setInfo] = useState<User>(userInfo);
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setInfo(prev => ({ ...prev, [name]: value }));
    }
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const button = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement;
        if(button.name === "register")
            onRegister(info);
        else if(button.name === "login")
            onLogin(info);
        else alert("Unknown " + button.name)
    }
    return (
        <form onSubmit={handleSubmit} className="flex flex-col p-4 justify-center border-[1px] border-red-600 h-max gap-4">
            <label>Login</label>
            <input type="text" name="login" value={info.login} onChange={handleInputChange}></input>
            <label>Password</label>
            <input type="text" name="password" value={info.password} onChange={handleInputChange}></input>
            <div className="flex flex-row w-[100%] justify-between">
                <button type="submit" name="register" className="bg-slate-200 w-[30%]">Register</button>
                <button type="submit" name="login" className="bg-slate-200 w-[30%]">Login</button>
            </div>
        </form>
    )
}