import { useAppSelector } from "./app/hooks"
import { LoginPage } from "./pages/LoginPage"
import { ChatPage } from "./pages/ChatPage"

const App = () => {
  const user = useAppSelector(state => state.auth.user)

  return (
    <div>
      {user ? <ChatPage /> : <LoginPage />}
    </div>
  )
}

export default App