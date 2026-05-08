"use client";

import { useState } from "react";
import { api } from "@/lib/api";

export default function CreatePost({ onNewPost }) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  async function create() {
    if (!text.trim()) return;

    setLoading(true);
    try {
      const post = await api("/api/posts", {
        method: "POST",
        body: JSON.stringify({
          authorId: 1,
          authorType: "USER",
          content: text,
        }),
      });

      setText("");
      onNewPost(post);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        borderRadius: 10,
        padding: 12,
        boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
        marginBottom: 16,
      }}
    >
      {/* TOP ROW */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginBottom: 10,
        }}
      >
        {/* AVATAR */}
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            backgroundColor: "#e4e6eb",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          U
        </div>

        {/* INPUT */}
        <textarea
          placeholder="What’s on your mind?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={1}
          style={{
            flex: 1,
            resize: "none",
            border: "none",
            borderRadius: 20,
            backgroundColor: "#f0f2f5",
            padding: "10px 14px",
            fontSize: 15,
            outline: "none",
            lineHeight: 1.4,
          }}
          onInput={(e) => {
            e.target.style.height = "auto";
            e.target.style.height = e.target.scrollHeight + "px";
          }}
        />
      </div>

      {/* DIVIDER */}
      <div
        style={{
          height: 1,
          backgroundColor: "#dadde1",
          marginBottom: 10,
        }}
      />

      {/* ACTIONS */}
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
        }}
      >
        <button
          onClick={create}
          disabled={loading || !text.trim()}
          style={{
            border: "none",
            backgroundColor: text.trim() ? "#1877f2" : "#e4e6eb",
            color: text.trim() ? "#ffffff" : "#65676b",
            padding: "8px 18px",
            borderRadius: 20,
            fontSize: 14,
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
  );
}