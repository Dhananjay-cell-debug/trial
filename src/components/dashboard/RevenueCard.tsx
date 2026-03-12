"use client";

import { motion } from "framer-motion";
import { TrendingUp, Target } from "lucide-react";
import { formatCurrency, cn } from "@/lib/utils";
import { FORGE_CONFIG } from "@/lib/constants";

interface RevenueCardProps {
  earned: number;
  pipeline: number;
}

export default function RevenueCard({ earned, pipeline }: RevenueCardProps) {
  const target = FORGE_CONFIG.target.monthly;
  const progress = Math.min((earned / target) * 100, 100);
  const daysLeft = Math.ceil(
    (new Date(FORGE_CONFIG.target.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      style={{
        background: "linear-gradient(135deg, rgba(99,102,241,0.12), rgba(139,92,246,0.08))",
        border: "1px solid rgba(99,102,241,0.25)",
        borderRadius: "16px",
        padding: "24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          top: "-40px",
          right: "-40px",
          width: "160px",
          height: "160px",
          background: "radial-gradient(circle, rgba(99,102,241,0.2), transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px" }}>
        <div>
          <p style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase" }}>
            This Month
          </p>
          <p style={{ fontSize: "36px", fontWeight: 700, color: "var(--text-primary)", marginTop: "4px", letterSpacing: "-0.02em" }}>
            {formatCurrency(earned)}
          </p>
          <p style={{ fontSize: "12px", color: "var(--text-secondary)", marginTop: "4px" }}>
            of {formatCurrency(target)} target
          </p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "8px" }}>
          <span className="badge badge-accent">{daysLeft}d left</span>
          <div style={{ display: "flex", alignItems: "center", gap: "4px", color: "#10b981", fontSize: "12px" }}>
            <TrendingUp size={12} />
            <span>+{formatCurrency(pipeline)} in pipeline</span>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
          <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>Progress to ₹1.5L</span>
          <span style={{ fontSize: "12px", fontWeight: 600, color: "var(--accent-light)" }}>{progress.toFixed(1)}%</span>
        </div>
        <div className="progress-track">
          <motion.div
            className="progress-fill"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          />
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: "flex", gap: "16px", marginTop: "20px" }}>
        {[
          { label: "Invoiced", value: formatCurrency(earned), icon: <Target size={12} /> },
          { label: "Pipeline", value: formatCurrency(pipeline), icon: <TrendingUp size={12} /> },
          { label: "Gap", value: formatCurrency(Math.max(0, target - earned)), icon: <Target size={12} /> },
        ].map((stat) => (
          <div
            key={stat.label}
            style={{
              flex: 1,
              background: "rgba(255,255,255,0.04)",
              borderRadius: "8px",
              padding: "10px 12px",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "4px", color: "var(--text-muted)", fontSize: "11px", marginBottom: "4px" }}>
              {stat.icon}
              {stat.label}
            </div>
            <div style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>{stat.value}</div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
