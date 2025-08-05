import ChatProvider from './app/context/chat-provider'
import Routers from './app/routes/index.tsx'

function App() {

  return (
    <div>
      <ChatProvider>
        <Routers />
      </ChatProvider>
      
    </div>
  )
}

export default App
