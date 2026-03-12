"use client";

import { Bell, Search, Plus } from "lucide-react";
import { getGreeting } from "@/lib/utils";
import { FORGE_CONFIG } from "@/lib/constants";
import { useState } from "react";

export default function Topbar() {
  const greeting = getGreeting(FORGE_CONFIG.owner);
  const [search, setSearch] = useState("");

  return (
    <header
      style={{
        height: "60px",
        borderBottom: "1px solid var(--border)",
        background: "rgba(10, 10, 15, 0.8)",
        backdropFilter: "blur(20px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
        position: "sticky",
        top: 0,
        zIndex: 40,
      }}
    >
      {/* Greeting */}
      <div>
        <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>{greeting}</p>
      </div>

      {/* Search */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          borderRadius: "8px",
          padding: "7px 14px",
          width: "280px",
        }}
      >
        <Search size={14} color="var(--text-muted)" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search anything..."
          style={{
            background: "transparent",
            border: "none",
            color: "var(--text-primary)",
            fontSize: "13px",
            outline: "none",
            width: "100%",
          }}
        />
        <kbd
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid var(--border)",
            borderRadius: "4px",
            color: "var(--text-muted)",
            fontSize: "10px",
            padding: "2px 6px",
          }}
        >
          ⌘K
        </kbd>
      </div>

      {/* Actions */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <button
          style={{
            alignItems: "center",
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            border: "none",
            borderRadius: "8px",
            color: "white",
            cursor: "pointer",
            display: "flex",
            fontSize: "13px",
            fontWeight: 500,
            gap: "6px",
            padding: "7px 14px",
          }}
        >
          <Plus size={14} />
          Quick Add
        </button>

        <button
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: "8px",
            color: "var(--text-secondary)",
            cursor: "pointer",
            padding: "7px",
            position: "relative",
            display: "flex",
          }}
        >
          <Bell size={16} />
          <span
            style={{
              background: "#6366f1",
              borderRadius: "50%",
              height: "6px",
              position: "absolute",
              right: "6px",
              top: "6px",
              width: "6px",
            }}
          />
        </button>

        {/* Avatar */}
        <div
          style={{
            alignItems: "center",
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            borderRadius: "50%",
            color: "white",
            display: "flex",
            fontSize: "12px",
            fontWeight: 700,
            height: "34px",
            justifyContent: "center",
            width: "34px",
          }}
        >
          D
        </div>
      </div>
    </header>
  );
}
