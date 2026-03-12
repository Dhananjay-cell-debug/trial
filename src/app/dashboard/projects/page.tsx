import { FolderKanban } from "lucide-react";

const FEATURES = ["Tasks", "Timeline", "Files", "Status"];

export default function ProjectsPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div>
        <h1 style={{ fontSize: "22px", fontWeight: 700, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
          Projects
        </h1>
        <p style={{ fontSize: "13px", color: "var(--text-muted)", marginTop: "4px" }}>
          Plan, track, and deliver your client projects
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
            background: "linear-gradient(135deg, rgba(139,92,246,0.15), rgba(99,102,241,0.15))",
            border: "1px solid rgba(139,92,246,0.25)",
            borderRadius: "20px",
            padding: "20px",
            marginBottom: "8px",
          }}
        >
          <FolderKanban size={40} color="#8b5cf6" />
        </div>
        <h2 style={{ fontSize: "20px", fontWeight: 700, color: "var(--text-primary)" }}>Projects Module</h2>
        <p style={{ fontSize: "14px", color: "var(--text-muted)", textAlign: "center", maxWidth: "380px", lineHeight: "1.6" }}>
          Manage tasks, track milestones, and deliver projects on time. Kanban boards and timelines coming soon.
        </p>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "center", marginTop: "8px" }}>
          {FEATURES.map((f) => (
            <span
              key={f}
              style={{
                padding: "4px 14px",
                background: "rgba(139,92,246,0.08)",
                border: "1px solid rgba(139,92,246,0.2)",
                borderRadius: "20px",
                fontSize: "12px",
                color: "#8b5cf6",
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
