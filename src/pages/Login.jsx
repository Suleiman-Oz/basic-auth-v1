import React, { useState} from 'react'
import {login, logout} from "../store/store"
import { useDispatch, useSelector } from 'react-redux'

const Login = () => {
  const [newUsername, setNewUsername] = useState("");
  const dispatch = useDispatch();
  const username = useSelector((state) => state.user.value.username);
  return (
    <div style={{display: "flex", flexDirection: "column", width: "80%", margin: "20px auto", padding: "20px", textAlign: "center"}}>
      <h1>{username}</h1>
      <input style={{width: "100%", margin: "20px 0"}} onChange={(e) => setNewUsername(e.target.value)} type="text" />
      <button onClick={() => dispatch(login({ username: newUsername }))}>
        Submit Login
      </button>
      <button onClick={() => dispatch(logout({ username: "" }))}>Logout</button>
    </div>
  );
}

export default Login