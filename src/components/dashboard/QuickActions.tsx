"use client";

import { motion } from "framer-motion";
import { FileText, Users, FolderPlus, Sparkles, IndianRupee, Zap } from "lucide-react";
import Link from "next/link";

const ACTIONS = [
  { label: "New Proposal", icon: FileText, href: "/dashboard/proposals/new", color: "#6366f1", desc: "Generate with AI" },
  { label: "Add Client", icon: Users, href: "/dashboard/clients/new", color: "#8b5cf6", desc: "Add to pipeline" },
  { label: "New Project", icon: FolderPlus, href: "/dashboard/projects/new", color: "#06b6d4", desc: "Scaffold & track" },
  { label: "Ask AI", icon: Sparkles, href: "/dashboard/ai", color: "#f59e0b", desc: "Your business brain" },
  { label: "Log Income", icon: IndianRupee, href: "/dashboard/money/new", color: "#10b981", desc: "Track payment" },
  { label: "Quick Build", icon: Zap, href: "/dashboard/projects/scaffold", color: "#ec4899", desc: "Spin up boilerplate" },
];

export default function QuickActions() {
  return (
    <div className="glass" style={{ padding: "20px" }}>
      <h3 style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)", marginBottom: "16px" }}>
        Quick Actions
      </h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
        {ACTIONS.map((action, i) => (
          <motion.div
            key={action.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.06 }}
          >
            <Link
              href={action.href}
              style={{ textDecoration: "none" }}
            >
              <div
                style={{
                  background: `${action.color}10`,
                  border: `1px solid ${action.color}25`,
                  borderRadius: "10px",
                  cursor: "pointer",
                  padding: "14px 12px",
                  transition: "all 0.15s",
                  textAlign: "center",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background = `${action.color}20`;
                  (e.currentTarget as HTMLDivElement).style.borderColor = `${action.color}50`;
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background = `${action.color}10`;
                  (e.currentTarget as HTMLDivElement).style.borderColor = `${action.color}25`;
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                }}
              >
                <action.icon size={18} color={action.color} style={{ margin: "0 auto 8px" }} />
                <div style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-primary)" }}>{action.label}</div>
                <div style={{ fontSize: "10px", color: "var(--text-muted)", marginTop: "2px" }}>{action.desc}</div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
