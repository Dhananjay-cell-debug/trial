"use client";

import { motion } from "framer-motion";
import { CheckCircle2, MessageSquare, FileText, IndianRupee, User } from "lucide-react";

const ACTIVITY_ICONS = {
  deal: User,
  proposal: FileText,
  payment: IndianRupee,
  message: MessageSquare,
  task: CheckCircle2,
};

interface Activity {
  id: string;
  type: keyof typeof ACTIVITY_ICONS;
  title: string;
  sub: string;
  time: string;
  color: string;
}

interface ActivityFeedProps {
  activities: Activity[];
}

export default function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <div className="glass" style={{ padding: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
        <h3 style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>Recent Activity</h3>
        <button style={{ fontSize: "12px", color: "var(--accent-light)", background: "none", border: "none", cursor: "pointer" }}>
          View all
        </button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
        {activities.map((activity, i) => {
          const Icon = ACTIVITY_ICONS[activity.type];
          return (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "10px 12px",
                borderRadius: "8px",
                cursor: "pointer",
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "var(--bg-card-hover)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
            >
              <div
                style={{
                  background: `${activity.color}20`,
                  border: `1px solid ${activity.color}40`,
                  borderRadius: "8px",
                  color: activity.color,
                  padding: "6px",
                  display: "flex",
                  flexShrink: 0,
                }}
              >
                <Icon size={12} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: "13px", color: "var(--text-primary)", fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {activity.title}
                </div>
                <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "1px" }}>{activity.sub}</div>
              </div>
              <div style={{ fontSize: "11px", color: "var(--text-muted)", flexShrink: 0 }}>{activity.time}</div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
