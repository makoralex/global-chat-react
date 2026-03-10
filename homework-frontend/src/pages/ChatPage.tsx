import { useEffect, useState, useRef } from "react"
import { useAppDispatch, useAppSelector } from "../app/hooks"
import { fetchChats, sendMessage } from "../features/chat/chatSlice"
import { logout } from "../features/auth/authSlice"
import "./ChatPage.css"

export const ChatPage = () => {
    const dispatch = useAppDispatch()
    const messages = useAppSelector(state => state.chat.messages)
    const loading = useAppSelector(state => state.chat.loading)
    const [text, setText] = useState("")
    const messagesEndRef = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        dispatch(fetchChats())
    }, [dispatch])

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }, [messages])

    const handleSend = () => {
        const message = text.trim()
        if (!message) return

        dispatch(sendMessage(message))
        setText("")
    }

    return (
        <div className="chat-container">
            <button
                className="logout-button"
                onClick={() => dispatch(logout())}
            >
                выйти
            </button>

            <div className="chat-header">
                <h2>общий чат</h2>
            </div>

            <div className="messages">
                {loading && messages.length === 0 ? (
                    <div className="loading-spinner">
                        <div className="spinner"></div>
                    </div>
                ) : (
                    messages.map((msg, index) => (
                        <div className="message" key={msg.id || index}>
                            <span className="username">{msg.username}:</span>
                            <span className="message-text">{msg.body}</span>
                        </div>
                    ))
                )}
                <div ref={messagesEndRef}></div>
            </div>

            <div className="chat-input">
                <input
                    value={text}
                    onChange={e => setText(e.target.value)}
                    placeholder="введите сообщение..."
                    onKeyDown={e => { if (e.key === "Enter") handleSend() }}
                />
                <button onClick={handleSend}>отправить</button>
            </div>
        </div>
    )
}