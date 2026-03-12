import { Megaphone } from "lucide-react";

const FEATURES = ["Campaigns", "Templates", "Tracking", "Analytics"];

export default function OutreachPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div>
        <h1 style={{ fontSize: "22px", fontWeight: 700, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
          Outreach
        </h1>
        <p style={{ fontSize: "13px", color: "var(--text-muted)", marginTop: "4px" }}>
          Run targeted outreach campaigns and track responses
        </p>
      </div>

      <div
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          borderRadius: "16px",
          padding: "64px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: "16px",
          minHeight: "420px",
        }}
      >
        <div
          style={{
            background: "linear-gradient(135deg, rgba(239,68,68,0.15), rgba(245,158,11,0.1))",
            border: "1px solid rgba(239,68,68,0.25)",
            borderRadius: "20px",
            padding: "20px",
            marginBottom: "8px",
          }}
        >
          <Megaphone size={40} color="#ef4444" />
        </div>
        <h2 style={{ fontSize: "20px", fontWeight: 700, color: "var(--text-primary)" }}>Outreach Module</h2>
        <p style={{ fontSize: "14px", color: "var(--text-muted)", textAlign: "center", maxWidth: "380px", lineHeight: "1.6" }}>
          Manage LinkedIn and cold outreach campaigns, track reply rates, and follow up systematically.
        </p>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "center", marginTop: "8px" }}>
          {FEATURES.map((f) => (
            <span
              key={f}
              style={{
                padding: "4px 14px",
                background: "rgba(239,68,68,0.08)",
                border: "1px solid rgba(239,68,68,0.2)",
                borderRadius: "20px",
                fontSize: "12px",
                color: "#ef4444",
              }}
            >
              {f}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
