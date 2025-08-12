
import { type User, type UserRequestData } from "./types/types";
import {  useState } from "react";
import { PlayerField } from "./components/playerField/playerField";
import { GameField } from "./components/game-field/gameField";
import { chessApi } from "./utils/chessApi";

function App() {
  const [user, setUser] = useState<User>({
  login: "",
  password: "",
});
  const handleLogin = (user: User) => {
    setUser({...user})
    chessApi.loginUser(user).then(u => {
      const data = u as UserRequestData;
      setUser(prev => ({ ...data, password:  prev.password}));
    })
    .catch(err =>{
      alert(err)
    });
  }
   const handleRegister = (user: User) => {
    setUser({...user})
    chessApi.registerUser(user).then(u => {
      const data = u as UserRequestData;
      setUser(prev => ({ ...data, password:  prev.password}));
    })
    .catch(err =>{
      alert(err)
    });
  }
  const isUserAuthed = user.id && user.token;
  return (
    <div className="flex flex-row text-[2rem] bg-slate-500 min-h-[100vh]">
      <PlayerField userInfo={user} onLogin={handleLogin} onRegister={handleRegister}/>
      {isUserAuthed && <GameField user={user}/>}
    </div>
  );
}

export default App
