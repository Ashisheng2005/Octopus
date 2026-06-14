import { useState } from "react"
import { Plus } from "lucide-react"
import { useChat } from "@/lib/chat-store"
import { AgentSelector } from "@/components/agent-selector"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export function CreateGroupDialog() {
  const { members, createGroup } = useChat()
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  const agents = members.filter((m) => m.role !== "user")

  function reset() {
    setName("")
    setDescription("")
    setSelectedIds([])
  }

  function toggle(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )
  }

  function handleSubmit() {
    if (!name.trim()) return
    createGroup({
      name: name.trim(),
      description: description.trim() || "新建项目",
      memberIds: selectedIds,
    })
    reset()
    setOpen(false)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        setOpen(o)
        if (!o) reset()
      }}
    >
      <DialogTrigger
        render={
          <button
            type="button"
            aria-label="创建项目群聊"
            className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground"
          />
        }
      >
        <Plus className="h-4 w-4" />
      </DialogTrigger>

      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>创建项目群聊</DialogTitle>
          <DialogDescription>
            填写项目信息并选择参与协作的智能体。
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4 py-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="group-name">群名称</Label>
            <Input
              id="group-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="例如：电商后台开发"
              maxLength={20}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="group-desc">项目描述</Label>
            <Textarea
              id="group-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="一句话描述这个项目的目标"
              rows={2}
              maxLength={80}
            />
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <Label>选择智能体</Label>
              <span className="text-xs text-muted-foreground">
                已选 {selectedIds.length} 个
              </span>
            </div>
            <div className="max-h-64 overflow-y-auto pr-1">
              <AgentSelector
                agents={agents}
                selectedIds={selectedIds}
                onToggle={toggle}
              />
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            取消
          </Button>
          <Button onClick={handleSubmit} disabled={!name.trim()}>
            创建群聊
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
