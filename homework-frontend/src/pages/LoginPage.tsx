import { useState } from "react"
import { useAppDispatch, useAppSelector } from "../app/hooks"
import { loginUser, registerUser } from "../features/auth/authSlice"
import "./LoginPage.css"

export const LoginPage = () => {
    const dispatch = useAppDispatch()
    const error = useAppSelector(state => state.auth.error)
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")

    const handleRegister = () => {
        dispatch(registerUser({ username, password }))
    }

    const handleLogin = () => {
        dispatch(loginUser({ username, password }))
    }

    return (
        <div className="auth-page">
            <div className="auth-container">
                <h2>авторизация</h2>

                <input
                    placeholder="username"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                />

                <div className="auth-buttons">
                    <button onClick={handleLogin}>войти</button>
                    <button onClick={handleRegister}>зарегистрироваться</button>
                </div>

                {error && <div className="error">{error}</div>}
            </div>
        </div>
    )
}