import Sidebar from "@/components/ui/Sidebar";
import Topbar from "@/components/ui/Topbar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg-primary)" }}>
      {/* Background orbs */}
      <div
        className="orb"
        style={{ width: "400px", height: "400px", background: "rgba(99,102,241,0.08)", top: "-100px", left: "100px" }}
      />
      <div
        className="orb"
        style={{ width: "300px", height: "300px", background: "rgba(139,92,246,0.06)", bottom: "100px", right: "200px", animationDelay: "4s" }}
      />

      <Sidebar />

      {/* Main content area */}
      <div style={{ flex: 1, marginLeft: "220px", display: "flex", flexDirection: "column", minHeight: "100vh", position: "relative", zIndex: 1 }}>
        <Topbar />
        <main style={{ flex: 1, padding: "24px", maxWidth: "1400px", width: "100%" }}>
          {children}
        </main>
      </div>
    </div>
  );
}
