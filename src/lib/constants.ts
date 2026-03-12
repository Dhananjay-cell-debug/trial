export const FORGE_CONFIG = {
  name: "FORGE",
  owner: "Dhananjay",
  fullName: "Dhananjay's FORGE",
  target: {
    monthly: 150000,
    currency: "INR",
    deadline: "2026-06-06",
  },
  current: {
    monthly: 15000,
  },
};

export const NAV_ITEMS = [
  { id: "command-center", label: "Command Center", icon: "LayoutDashboard", href: "/dashboard" },
  { id: "proposals", label: "Proposals", icon: "FileText", href: "/dashboard/proposals" },
  { id: "clients", label: "Clients & Pipeline", icon: "Users", href: "/dashboard/clients" },
  { id: "projects", label: "Projects", icon: "FolderKanban", href: "/dashboard/projects" },
  { id: "second-brain", label: "Second Brain", icon: "Brain", href: "/dashboard/brain" },
  { id: "money", label: "Money", icon: "IndianRupee", href: "/dashboard/money" },
  { id: "outreach", label: "Outreach", icon: "Megaphone", href: "/dashboard/outreach" },
  { id: "ai-brain", label: "AI Assistant", icon: "Sparkles", href: "/dashboard/ai" },
] as const;

export const DEAL_STAGES = [
  { id: "lead", label: "Lead", color: "#475569" },
  { id: "contacted", label: "Contacted", color: "#6366f1" },
  { id: "proposal", label: "Proposal Sent", color: "#8b5cf6" },
  { id: "negotiation", label: "Negotiating", color: "#f59e0b" },
  { id: "won", label: "Won", color: "#10b981" },
  { id: "lost", label: "Lost", color: "#ef4444" },
] as const;

export const PROJECT_STATUS = [
  { id: "planning", label: "Planning", color: "#6366f1" },
  { id: "active", label: "Active", color: "#10b981" },
  { id: "review", label: "In Review", color: "#f59e0b" },
  { id: "delivered", label: "Delivered", color: "#8b5cf6" },
  { id: "on-hold", label: "On Hold", color: "#ef4444" },
] as const;
