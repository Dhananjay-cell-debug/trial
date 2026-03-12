import { Sparkles } from "lucide-react";

const FEATURES = ["Chat", "Analysis", "Automation", "Insights"];

export default function AiPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div>
        <h1 style={{ fontSize: "22px", fontWeight: 700, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
          AI Assistant
        </h1>
        <p style={{ fontSize: "13px", color: "var(--text-muted)", marginTop: "4px" }}>
          Your intelligent business co-pilot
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
            background: "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.2))",
            border: "1px solid rgba(99,102,241,0.3)",
            borderRadius: "20px",
            padding: "20px",
            marginBottom: "8px",
            boxShadow: "0 0 30px rgba(99,102,241,0.15)",
          }}
        >
          <Sparkles size={40} color="#6366f1" />
        </div>
        <h2 style={{ fontSize: "20px", fontWeight: 700, color: "var(--text-primary)" }}>AI Assistant Module</h2>
        <p style={{ fontSize: "14px", color: "var(--text-muted)", textAlign: "center", maxWidth: "380px", lineHeight: "1.6" }}>
          Ask questions, get business insights, draft proposals, and automate workflows — your AI co-pilot is almost ready.
        </p>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "center", marginTop: "8px" }}>
          {FEATURES.map((f) => (
            <span
              key={f}
              style={{
                padding: "4px 14px",
                background: "var(--accent-dim)",
                border: "1px solid rgba(99,102,241,0.2)",
                borderRadius: "20px",
                fontSize: "12px",
                color: "var(--accent-light)",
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
