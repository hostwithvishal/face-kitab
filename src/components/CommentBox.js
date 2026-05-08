"use client";

import { useState } from "react";
import { api } from "@/lib/api";

export default function CommentBox({ postId, onAdd }) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit() {
    if (!text.trim()) return;

    setLoading(true);
    try {
      const comment = await api(`/api/posts/${postId}/comments`, {
        method: "POST",
        body: JSON.stringify({
          authorId: 2,
          authorType: "USER",
          content: text,
          depthLevel: 1,
        }),
      });

      setText("");
      onAdd(comment);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        display: "flex",
        gap: 10,
        alignItems: "flex-start",
        backgroundColor: "#ffffff",
        padding: 12,
        borderRadius: 10,
        boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
      }}
    >
      {/* AVATAR */}
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: "50%",
          backgroundColor: "#e4e6eb",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 14,
          fontWeight: 600,
          flexShrink: 0,
        }}
      >
        U
      </div>

      {/* INPUT */}
      <div style={{ flex: 1 }}>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a comment…"
          rows={2}
          style={{
            width: "100%",
            resize: "none",
            borderRadius: 18,
            border: "none",
            backgroundColor: "#f0f2f5",
            padding: "8px 12px",
            fontSize: 14,
            outline: "none",
            lineHeight: 1.4,
          }}
        />

        {/* ACTION */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 6 }}>
          <button
            onClick={submit}
            disabled={loading || !text.trim()}
            style={{
              border: "none",
              backgroundColor: text.trim() ? "#1877f2" : "#e4e6eb",
              color: text.trim() ? "#ffffff" : "#65676b",
              padding: "6px 14px",
              borderRadius: 18,
              fontSize: 13,
              fontWeight: 600,
              cursor: text.trim() ? "pointer" : "not-allowed",
              transition: "background-color 0.2s, transform 0.1s",
            }}
            onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.96)")}
            onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            {loading ? "Posting…" : "Post"}
          </button>
        </div>
      </div>
    </div>
  );
}