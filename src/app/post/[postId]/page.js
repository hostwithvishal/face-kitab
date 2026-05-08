"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import CommentBox from "@/components/CommentBox";
import Swal from "sweetalert2";

export default function PostPage({ params }) {
  const { postId } = params;
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api(`/api/posts/${postId}/comments`)
      .then(setComments)
      .catch(() => {
        Swal.fire({
          icon: "error",
          title: "Failed to load comments",
          text: "Please refresh and try again",
        });
      })
      .finally(() => setLoading(false));
  }, [postId]);

  return (
    <div
      style={{
        maxWidth: 600,
        margin: "0 auto",
        padding: "20px 12px",
      }}
    >
      {/* ADD COMMENT */}
      <CommentBox
        postId={postId}
        onAdd={(c) => {
          setComments((prev) => [...prev, c]);
          Swal.fire({
            icon: "success",
            title: "Comment added",
            timer: 1200,
            showConfirmButton: false,
          });
        }}
      />

      {/* COMMENTS */}
      <div style={{ marginTop: 16 }}>
        {loading ? (
          <>
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                style={{
                  height: 70,
                  backgroundColor: "#ffffff",
                  borderRadius: 10,
                  boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
                  marginBottom: 12,
                  animation: "pulse 1.5s infinite",
                }}
              />
            ))}
          </>
        ) : comments.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              fontSize: 14,
              color: "#65676b",
              padding: "30px 0",
            }}
          >
            Be the first to comment 💬
          </div>
        ) : (
          comments.map((c) => (
            <div
              key={c.id}
              style={{
                marginLeft: c.depthLevel * 20,
                backgroundColor: "#ffffff",
                borderRadius: 10,
                padding: 12,
                marginBottom: 10,
                boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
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
              {/* HEADER */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 6,
                }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    backgroundColor: "#e4e6eb",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 14,
                    fontWeight: 600,
                  }}
                >
                  {c.authorType === "BOT" ? "🤖" : "U"}
                </div>

                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#050505",
                  }}
                >
                  {c.authorType}
                </span>
              </div>

              {/* CONTENT */}
              <p
                style={{
                  fontSize: 14,
                  color: "#050505",
                  margin: 0,
                  lineHeight: 1.4,
                  whiteSpace: "pre-line",
                }}
              >
                {c.content}
              </p>

              {/* ACTIONS (FB STYLE PLACEHOLDER) */}
              <div
                style={{
                  marginTop: 6,
                  fontSize: 12,
                  color: "#65676b",
                  display: "flex",
                  gap: 12,
                }}
              >
                <span style={{ cursor: "pointer" }}>Like</span>
                <span style={{ cursor: "pointer" }}>Reply</span>
                <span>Just now</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}