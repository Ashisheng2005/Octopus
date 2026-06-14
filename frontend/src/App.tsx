import { ChatProvider } from "@/lib/chat-store"
import { GroupSidebar } from "@/components/group-sidebar"
import { ChatWindow } from "@/components/chat-window"

export default function App() {
  return (
    <ChatProvider>
      <main className="flex h-screen w-full overflow-hidden bg-background text-foreground">
        <GroupSidebar />
        <ChatWindow />
      </main>
    </ChatProvider>
  )
}
