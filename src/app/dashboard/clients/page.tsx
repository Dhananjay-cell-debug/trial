import { Users } from "lucide-react";

const FEATURES = ["Pipeline", "Contact History", "Invoices", "Tags"];

export default function ClientsPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div>
        <h1 style={{ fontSize: "22px", fontWeight: 700, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
          Clients & Pipeline
        </h1>
        <p style={{ fontSize: "13px", color: "var(--text-muted)", marginTop: "4px" }}>
          Manage your client relationships and sales pipeline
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
            background: "linear-gradient(135deg, rgba(16,185,129,0.15), rgba(6,182,212,0.15))",
            border: "1px solid rgba(16,185,129,0.25)",
            borderRadius: "20px",
            padding: "20px",
            marginBottom: "8px",
          }}
        >
          <Users size={40} color="#10b981" />
        </div>
        <h2 style={{ fontSize: "20px", fontWeight: 700, color: "var(--text-primary)" }}>Clients & Pipeline Module</h2>
        <p style={{ fontSize: "14px", color: "var(--text-muted)", textAlign: "center", maxWidth: "380px", lineHeight: "1.6" }}>
          Track leads, manage clients, and visualize your sales pipeline from first contact to close.
        </p>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "center", marginTop: "8px" }}>
          {FEATURES.map((f) => (
            <span
              key={f}
              style={{
                padding: "4px 14px",
                background: "rgba(16,185,129,0.08)",
                border: "1px solid rgba(16,185,129,0.2)",
                borderRadius: "20px",
                fontSize: "12px",
                color: "#10b981",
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
