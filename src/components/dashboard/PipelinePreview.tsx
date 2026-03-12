"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { formatCurrency } from "@/lib/utils";

interface Deal {
  id: string;
  name: string;
  company: string;
  stage: string;
  stageColor: string;
  value: number;
  probability: number;
}

interface PipelinePreviewProps {
  deals: Deal[];
  totalValue: number;
}

export default function PipelinePreview({ deals, totalValue }: PipelinePreviewProps) {
  return (
    <div className="glass" style={{ padding: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
        <div>
          <h3 style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>Active Pipeline</h3>
          <p style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" }}>
            {formatCurrency(totalValue)} total value
          </p>
        </div>
        <Link
          href="/dashboard/clients"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
            fontSize: "12px",
            color: "var(--accent-light)",
            textDecoration: "none",
          }}
        >
          View all <ArrowRight size={12} />
        </Link>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {deals.map((deal, i) => (
          <motion.div
            key={deal.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "12px",
              background: "rgba(255,255,255,0.02)",
              border: "1px solid var(--border)",
              borderRadius: "10px",
              cursor: "pointer",
              transition: "all 0.15s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(99,102,241,0.06)";
              e.currentTarget.style.borderColor = "rgba(99,102,241,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.02)";
              e.currentTarget.style.borderColor = "var(--border)";
            }}
          >
            {/* Avatar */}
            <div
              style={{
                alignItems: "center",
                background: `${deal.stageColor}20`,
                border: `1px solid ${deal.stageColor}40`,
                borderRadius: "8px",
                color: deal.stageColor,
                display: "flex",
                fontSize: "12px",
                fontWeight: 700,
                height: "36px",
                justifyContent: "center",
                width: "36px",
                flexShrink: 0,
              }}
            >
              {deal.company[0]}
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: "13px", fontWeight: 500, color: "var(--text-primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {deal.name}
              </div>
              <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "1px" }}>{deal.company}</div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "4px" }}>
              <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)" }}>
                {formatCurrency(deal.value)}
              </div>
              <span
                style={{
                  background: `${deal.stageColor}20`,
                  border: `1px solid ${deal.stageColor}40`,
                  borderRadius: "100px",
                  color: deal.stageColor,
                  fontSize: "10px",
                  fontWeight: 600,
                  padding: "2px 8px",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                {deal.stage}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
