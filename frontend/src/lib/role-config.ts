import type { AgentRole, TaskStatus } from "@/lib/types"

/** 角色中文名 + 语义色（用于头像底色、徽标、气泡边框） */
export const ROLE_CONFIG: Record<
  AgentRole,
  { label: string; shortLabel: string; color: string; badgeClass: string }
> = {
  user: {
    label: "我",
    shortLabel: "我",
    color: "var(--role-user)",
    badgeClass: "bg-[var(--role-user)]/15 text-[var(--role-user)]",
  },
  admin: {
    label: "管理员",
    shortLabel: "管",
    color: "var(--role-admin)",
    badgeClass: "bg-[var(--role-admin)]/15 text-[var(--role-admin)]",
  },
  leader: {
    label: "项目组长",
    shortLabel: "长",
    color: "var(--role-leader)",
    badgeClass: "bg-[var(--role-leader)]/15 text-[var(--role-leader)]",
  },
  coder: {
    label: "开发",
    shortLabel: "码",
    color: "var(--role-coder)",
    badgeClass: "bg-[var(--role-coder)]/15 text-[var(--role-coder)]",
  },
  tester: {
    label: "测试",
    shortLabel: "测",
    color: "var(--role-tester)",
    badgeClass: "bg-[var(--role-tester)]/15 text-[var(--role-tester)]",
  },
  docs: {
    label: "文档",
    shortLabel: "档",
    color: "var(--role-docs)",
    badgeClass: "bg-[var(--role-docs)]/15 text-[var(--role-docs)]",
  },
}

export const STATUS_CONFIG: Record<
  "online" | "busy" | "offline",
  { label: string; dotClass: string }
> = {
  online: { label: "在线", dotClass: "bg-[var(--status-online)]" },
  busy: { label: "忙碌", dotClass: "bg-[var(--status-busy)]" },
  offline: { label: "离线", dotClass: "bg-muted-foreground/40" },
}

export const TASK_STATUS_CONFIG: Record<
  TaskStatus,
  { label: string; className: string }
> = {
  pending: { label: "待处理", className: "bg-muted text-muted-foreground" },
  running: {
    label: "进行中",
    className: "bg-[var(--role-coder)]/15 text-[var(--role-coder)]",
  },
  done: {
    label: "已完成",
    className: "bg-[var(--status-online)]/15 text-[var(--status-online)]",
  },
  failed: {
    label: "失败",
    className: "bg-destructive/15 text-destructive",
  },
}
