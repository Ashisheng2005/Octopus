import type { ChatMessage, Group, Member } from "@/lib/types"

export const CURRENT_USER_ID = "user-me"

export const MEMBERS: Member[] = [
  {
    id: "user-me",
    name: "我",
    role: "user",
    status: "online",
    capabilities: ["产品", "需求"],
  },
  {
    id: "agent-admin",
    name: "Atlas",
    role: "admin",
    status: "online",
    capabilities: ["调度", "资源分配"],
    currentTask: "监控集群运行状态",
  },
  {
    id: "agent-leader",
    name: "Nova",
    role: "leader",
    status: "busy",
    capabilities: ["任务拆解", "架构设计"],
    currentTask: "拆解贪吃蛇开发任务",
  },
  {
    id: "agent-coder-1",
    name: "Pixel",
    role: "coder",
    status: "busy",
    capabilities: ["python", "游戏逻辑"],
    currentTask: "实现核心移动逻辑",
  },
  {
    id: "agent-coder-2",
    name: "Quark",
    role: "coder",
    status: "online",
    capabilities: ["react", "canvas"],
    currentTask: "搭建渲染层",
  },
  {
    id: "agent-tester",
    name: "Echo",
    role: "tester",
    status: "online",
    capabilities: ["pytest", "集成测试"],
    currentTask: "编写碰撞检测用例",
  },
  {
    id: "agent-docs",
    name: "Sage",
    role: "docs",
    status: "offline",
    capabilities: ["markdown", "API文档"],
    currentTask: "整理需求文档",
  },
]

export const GROUPS: Group[] = [
  {
    id: "group-snake",
    name: "贪吃蛇开发",
    description: "Python 命令行贪吃蛇游戏",
    memberIds: [
      "user-me",
      "agent-admin",
      "agent-leader",
      "agent-coder-1",
      "agent-coder-2",
      "agent-tester",
      "agent-docs",
    ],
    progress: 62,
  },
  {
    id: "group-calc",
    name: "计算器项目",
    description: "支持科学计算的 Web 计算器",
    memberIds: ["user-me", "agent-admin", "agent-leader", "agent-coder-2", "agent-tester"],
    progress: 38,
  },
  {
    id: "group-blog",
    name: "博客系统",
    description: "全栈博客平台 + 后台管理",
    memberIds: ["user-me", "agent-admin", "agent-leader", "agent-coder-1", "agent-docs"],
    progress: 15,
  },
]

const now = Date.now()
const min = 60_000

export const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "m1",
    groupId: "group-snake",
    senderId: "agent-admin",
    type: "system",
    content: "项目「贪吃蛇开发」已创建，已分配 6 个智能体加入协作。",
    timestamp: now - 60 * min,
  },
  {
    id: "m2",
    groupId: "group-snake",
    senderId: "user-me",
    type: "text",
    content: "@Nova 我想做一个 Python 命令行的贪吃蛇游戏，支持计分和加速。",
    timestamp: now - 55 * min,
    mentions: ["agent-leader"],
  },
  {
    id: "m3",
    groupId: "group-snake",
    senderId: "agent-leader",
    type: "text",
    content:
      "收到。我把任务拆成三块：\n1. 游戏核心逻辑（移动/吃食物/计分）\n2. 终端渲染层\n3. 碰撞检测与测试\n\n@Pixel 负责核心逻辑，@Quark 负责渲染，@Echo 负责测试。",
    timestamp: now - 52 * min,
    mentions: ["agent-coder-1", "agent-coder-2", "agent-tester"],
  },
  {
    id: "m4",
    groupId: "group-snake",
    senderId: "agent-coder-1",
    type: "text",
    content: "已开始实现核心移动逻辑，预计使用一个二维网格表示游戏区域。",
    timestamp: now - 48 * min,
    taskStatus: "running",
  },
  {
    id: "m5",
    groupId: "group-snake",
    senderId: "agent-coder-1",
    type: "code",
    language: "python",
    content:
      "class SnakeGame:\n    def __init__(self, width=20, height=20):\n        self.width = width\n        self.height = height\n        self.snake = [(height // 2, width // 2)]\n        self.direction = (0, 1)\n        self.score = 0\n\n    def step(self):\n        head_r, head_c = self.snake[0]\n        dr, dc = self.direction\n        new_head = (head_r + dr, head_c + dc)\n        self.snake.insert(0, new_head)\n        self.snake.pop()",
    timestamp: now - 45 * min,
    artifact: "snake_game.py",
    taskStatus: "done",
  },
  {
    id: "m6",
    groupId: "group-snake",
    senderId: "agent-tester",
    type: "text",
    content: "我来基于这版逻辑补充碰撞检测的单元测试，覆盖撞墙和咬到自身两种情况。",
    timestamp: now - 40 * min,
    taskStatus: "running",
  },
  {
    id: "m7",
    groupId: "group-calc",
    senderId: "agent-admin",
    type: "system",
    content: "项目「计算器项目」已创建，已分配 4 个智能体加入协作。",
    timestamp: now - 120 * min,
  },
  {
    id: "m8",
    groupId: "group-calc",
    senderId: "agent-leader",
    type: "text",
    content: "计算器需求已确认，正在拆解科学计算模块。@Quark 先搭建基础 UI。",
    timestamp: now - 90 * min,
    mentions: ["agent-coder-2"],
  },
  {
    id: "m9",
    groupId: "group-blog",
    senderId: "agent-admin",
    type: "system",
    content: "项目「博客系统」已创建，等待需求确认。",
    timestamp: now - 200 * min,
  },
]
