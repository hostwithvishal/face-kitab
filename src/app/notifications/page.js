"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import Swal from "sweetalert2";

export default function Notifications() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api("/api/users/1/notifications")
      .then(setData)
      .catch(() => {
        Swal.fire({
          icon: "error",
          title: "Oops!",
          text: "Failed to load notifications",
        });
      })
      .finally(() => setLoading(false));
  }, []);

  /* LOADING SKELETON */
  if (loading) {
    return (
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            style={{
              height: 56,
              borderRadius: 10,
              backgroundColor: "#ffffff",
              boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
              marginBottom: 12,
              animation: "pulse 1.5s infinite",
            }}
          />
        ))}
      </div>
    );
  }

  /* EMPTY STATE */
  if (!data.length) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "40px 0",
          fontSize: 14,
          color: "#65676b",
        }}
      >
        🎉 You’re all caught up!
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: 600,
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      {data.map((n) => (
        <div
          key={n.id}
          style={{
            display: "flex",
            gap: 12,
            alignItems: "flex-start",
            padding: 12,
            borderRadius: 10,
            backgroundColor: "#ffffff",
            boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
            cursor: "pointer",
            transition: "background-color 0.2s, transform 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#f0f2f5";
            e.currentTarget.style.transform = "translateY(-1px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#ffffff";
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          {/* ICON */}
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              backgroundColor: "#e4e6eb",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              flexShrink: 0,
            }}
          >
            🔔
          </div>

          {/* MESSAGE */}
          <div style={{ flex: 1 }}>
            <p
              style={{
                fontSize: 14,
                color: "#050505",
                margin: 0,
                lineHeight: 1.4,
              }}
            >
              {n.message}
            </p>
            <p
              style={{
                fontSize: 12,
                color: "#65676b",
                marginTop: 4,
              }}
            >
              Just now
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}