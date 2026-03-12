"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface Stat {
  label: string;
  value: string | number;
  sub?: string;
  icon: LucideIcon;
  trend?: { value: string; up: boolean };
  color: string;
}

interface StatsGridProps {
  stats: Stat[];
}

export default function StatsGrid({ stats }: StatsGridProps) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "12px",
      }}
    >
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: i * 0.07 }}
          className="glass"
          style={{ padding: "18px 20px", cursor: "default" }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
            <div
              style={{
                background: `${stat.color}20`,
                border: `1px solid ${stat.color}40`,
                borderRadius: "8px",
                color: stat.color,
                padding: "7px",
                display: "flex",
              }}
            >
              <stat.icon size={14} />
            </div>
            {stat.trend && (
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 500,
                  color: stat.trend.up ? "#10b981" : "#ef4444",
                }}
              >
                {stat.trend.up ? "↑" : "↓"} {stat.trend.value}
              </span>
            )}
          </div>
          <div style={{ fontSize: "24px", fontWeight: 700, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
            {stat.value}
          </div>
          <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" }}>{stat.label}</div>
          {stat.sub && (
            <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "4px" }}>{stat.sub}</div>
          )}
        </motion.div>
      ))}
    </div>
  );
}
