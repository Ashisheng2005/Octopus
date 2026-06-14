export type AgentRole = "admin" | "leader" | "coder" | "tester" | "docs" | "user"

export type AgentStatus = "online" | "busy" | "offline"

export type MessageType = "text" | "code" | "system"

export type TaskStatus = "pending" | "running" | "done" | "failed"

export interface Member {
  id: string
  name: string
  role: AgentRole
  status: AgentStatus
  /** 能力标签，如 ["python", "react"] */
  capabilities: string[]
  /** 当前正在处理的任务描述 */
  currentTask?: string
}

export interface ChatMessage {
  id: string
  groupId: string
  senderId: string
  type: MessageType
  content: string
  timestamp: number
  /** 被 @ 提及的成员 id */
  mentions?: string[]
  /** 代码块语言（type 为 code 时） */
  language?: string
  /** 附件/产物文件名 */
  artifact?: string
  /** 任务状态徽标 */
  taskStatus?: TaskStatus
}

export interface Group {
  id: string
  name: string
  /** 项目描述 */
  description: string
  memberIds: string[]
  /** 整体进度 0-100 */
  progress: number
}
