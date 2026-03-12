import { Settings } from "lucide-react";

const FEATURES = ["Profile", "Notifications", "Integrations", "Billing"];

export default function SettingsPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div>
        <h1 style={{ fontSize: "22px", fontWeight: 700, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
          Settings
        </h1>
        <p style={{ fontSize: "13px", color: "var(--text-muted)", marginTop: "4px" }}>
          Manage your account, preferences, and integrations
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
            background: "linear-gradient(135deg, rgba(100,116,139,0.2), rgba(71,85,105,0.2))",
            border: "1px solid rgba(100,116,139,0.3)",
            borderRadius: "20px",
            padding: "20px",
            marginBottom: "8px",
          }}
        >
          <Settings size={40} color="#94a3b8" />
        </div>
        <h2 style={{ fontSize: "20px", fontWeight: 700, color: "var(--text-primary)" }}>Settings Module</h2>
        <p style={{ fontSize: "14px", color: "var(--text-muted)", textAlign: "center", maxWidth: "380px", lineHeight: "1.6" }}>
          Configure your profile, notification preferences, third-party integrations, and billing details.
        </p>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "center", marginTop: "8px" }}>
          {FEATURES.map((f) => (
            <span
              key={f}
              style={{
                padding: "4px 14px",
                background: "rgba(100,116,139,0.08)",
                border: "1px solid rgba(100,116,139,0.2)",
                borderRadius: "20px",
                fontSize: "12px",
                color: "#94a3b8",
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
