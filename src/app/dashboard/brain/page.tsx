import { Brain } from "lucide-react";

const FEATURES = ["Notes", "Saved Links", "Ideas", "Resources"];

export default function BrainPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div>
        <h1 style={{ fontSize: "22px", fontWeight: 700, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
          Second Brain
        </h1>
        <p style={{ fontSize: "13px", color: "var(--text-muted)", marginTop: "4px" }}>
          Capture ideas, notes, and resources in one place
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
            background: "linear-gradient(135deg, rgba(6,182,212,0.15), rgba(99,102,241,0.15))",
            border: "1px solid rgba(6,182,212,0.25)",
            borderRadius: "20px",
            padding: "20px",
            marginBottom: "8px",
          }}
        >
          <Brain size={40} color="#06b6d4" />
        </div>
        <h2 style={{ fontSize: "20px", fontWeight: 700, color: "var(--text-primary)" }}>Second Brain Module</h2>
        <p style={{ fontSize: "14px", color: "var(--text-muted)", textAlign: "center", maxWidth: "380px", lineHeight: "1.6" }}>
          Capture and organise your knowledge — notes, links, ideas, and resources — all searchable and connected.
        </p>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "center", marginTop: "8px" }}>
          {FEATURES.map((f) => (
            <span
              key={f}
              style={{
                padding: "4px 14px",
                background: "rgba(6,182,212,0.08)",
                border: "1px solid rgba(6,182,212,0.2)",
                borderRadius: "20px",
                fontSize: "12px",
                color: "#06b6d4",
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
