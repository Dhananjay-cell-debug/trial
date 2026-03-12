"use client";

import { Users, FolderKanban, IndianRupee, Megaphone } from "lucide-react";
import RevenueCard from "@/components/dashboard/RevenueCard";
import StatsGrid from "@/components/dashboard/StatsGrid";
import ActivityFeed from "@/components/dashboard/ActivityFeed";
import PipelinePreview from "@/components/dashboard/PipelinePreview";
import QuickActions from "@/components/dashboard/QuickActions";

// Sample data — will be replaced with real Supabase data
const SAMPLE_STATS = [
  { label: "Active Clients", value: 3, sub: "2 new this week", icon: Users, color: "#6366f1", trend: { value: "2", up: true } },
  { label: "Active Projects", value: 5, sub: "1 due this week", icon: FolderKanban, color: "#8b5cf6", trend: { value: "1", up: true } },
  { label: "Pipeline Value", value: "₹4.2L", sub: "8 open deals", icon: IndianRupee, color: "#10b981", trend: { value: "20%", up: true } },
  { label: "Outreach Sent", value: 142, sub: "Last 7 days", icon: Megaphone, color: "#f59e0b", trend: { value: "34", up: true } },
];

const SAMPLE_DEALS = [
  { id: "1", name: "Full Business Ecosystem", company: "Nexus D2C", stage: "Proposal", stageColor: "#8b5cf6", value: 150000, probability: 70 },
  { id: "2", name: "AI Automation Suite", company: "GrowFast Agency", stage: "Negotiating", stageColor: "#f59e0b", value: 85000, probability: 80 },
  { id: "3", name: "SaaS Dashboard Build", company: "FinTrack", stage: "Contacted", stageColor: "#6366f1", value: 120000, probability: 40 },
];

const SAMPLE_ACTIVITIES = [
  { id: "1", type: "deal" as const, title: "New lead: Nexus D2C replied", sub: "LinkedIn outreach", time: "2m ago", color: "#6366f1" },
  { id: "2", type: "proposal" as const, title: "Proposal sent to GrowFast Agency", sub: "₹85,000 project", time: "1h ago", color: "#8b5cf6" },
  { id: "3", type: "payment" as const, title: "Payment received ₹40,000", sub: "FinTrack — Milestone 1", time: "3h ago", color: "#10b981" },
  { id: "4", type: "task" as const, title: "Project scaffolded: RealOS v1", sub: "Next.js + Supabase", time: "5h ago", color: "#06b6d4" },
  { id: "5", type: "message" as const, title: "Client approved homepage design", sub: "Nexus D2C project", time: "Yesterday", color: "#f59e0b" },
];

export default function CommandCenter() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: "22px", fontWeight: 700, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
          Command Center
        </h1>
        <p style={{ fontSize: "13px", color: "var(--text-muted)", marginTop: "4px" }}>
          Your business at a glance — {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}
        </p>
      </div>

      {/* Revenue + Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", alignItems: "start" }}>
        <RevenueCard earned={40000} pipeline={420000} />
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <StatsGrid stats={SAMPLE_STATS} />
        </div>
      </div>

      {/* Bottom grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1.2fr", gap: "16px" }}>
        <QuickActions />
        <PipelinePreview deals={SAMPLE_DEALS} totalValue={355000} />
        <ActivityFeed activities={SAMPLE_ACTIVITIES} />
      </div>
    </div>
  );
}
