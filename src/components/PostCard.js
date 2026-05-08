"use client";

import Link from "next/link";
import { api } from "@/lib/api";
import { useState } from "react";

export default function PostCard({ post }) {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(post.likeCount ?? 0);

  async function likePost() {
    if (liked) return;

    setLiked(true);
    setLikes((prev) => prev + 1);

    try {
      await api(`/api/posts/${post.id}/like?userId=1`, {
        method: "POST",
      });
    } catch {
      setLiked(false);
      setLikes((prev) => prev - 1);
    }
  }

  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        borderRadius: 10,
        padding: 12,
        marginTop: 12,
        boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
        transition: "transform 0.2s, box-shadow 0.2s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.12)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 1px 2px rgba(0,0,0,0.1)";
      }}
    >
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginBottom: 8,
        }}
      >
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

        <div>
          <div
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: "#050505",
            }}
          >
            User
          </div>
          <div
            style={{
              fontSize: 12,
              color: "#65676b",
            }}
          >
            Just now
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div
        style={{
          fontSize: 15,
          color: "#050505",
          lineHeight: 1.4,
          marginBottom: 10,
          whiteSpace: "pre-line",
        }}
      >
        {post.content}
      </div>

      {/* DIVIDER */}
      <div
        style={{
          height: 1,
          backgroundColor: "#dadde1",
          marginBottom: 8,
        }}
      />

      {/* ACTIONS */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
        }}
      >
        {/* LIKE */}
        <button
          onClick={likePost}
          style={{
            flex: 1,
            border: "none",
            background: "transparent",
            padding: 8,
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer",
            color: liked ? "#1877f2" : "#65676b",
            borderRadius: 6,
            transition: "background-color 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#f0f2f5";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "transparent";
          }}
        >
          👍 Like {likes > 0 && `(${likes})`}
        </button>

        {/* COMMENT */}
        <Link
          href={`/post/${post.id}`}
          style={{
            flex: 1,
            textAlign: "center",
            padding: 8,
            fontSize: 14,
            fontWeight: 600,
            textDecoration: "none",
            color: "#65676b",
            borderRadius: 6,
            display: "block",
            transition: "background-color 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#f0f2f5";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "transparent";
          }}
        >
          💬 Comment
        </Link>

        {/* SHARE (UI ONLY) */}
        <button
          style={{
            flex: 1,
            border: "none",
            background: "transparent",
            padding: 8,
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer",
            color: "#65676b",
            borderRadius: 6,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#f0f2f5";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "transparent";
          }}
        >
          🔄 Share
        </button>
      </div>
    </div>
  );
}