"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import CreatePost from "@/components/CreatePost";
import PostCard from "@/components/PostCard";
import Swal from "sweetalert2";

export default function FeedPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // GET ALL POSTS
  useEffect(() => {
    api("/api/posts")
      .then(setPosts)
      .catch(() => {
        Swal.fire({
          icon: "error",
          title: "Failed to load feed",
          text: "Please try again later",
        });
      })
      .finally(() => setLoading(false));
  }, []);

  function handleNewPost(post) {
    setPosts((prev) => [post, ...prev]);

    Swal.fire({
      icon: "success",
      title: "Posted!",
      text: "Your post is live 🎉",
      timer: 1500,
      showConfirmButton: false,
    });
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f0f2f5",
        padding: "24px 12px",
      }}
    >
      <div
        style={{
          maxWidth: 680,
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        {/* PAGE TITLE */}
        <h2
          style={{
            fontSize: 20,
            fontWeight: 600,
            color: "#050505",
            marginBottom: 4,
          }}
        >
          Feed
        </h2>

        {/* CREATE POST */}
        <CreatePost onNewPost={handleNewPost} />

        {/* FEED */}
        {loading ? (
          <>
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                style={{
                  height: 140,
                  borderRadius: 12,
                  backgroundColor: "#ffffff",
                  boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
                  animation: "pulse 1.5s infinite",
                }}
              />
            ))}
          </>
        ) : posts.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "32px 0",
              fontSize: 14,
              color: "#65676b",
            }}
          >
            No posts yet. Start the conversation 🚀
          </div>
        ) : (
          posts.map((post) => (
            <div
              key={post.id}
              style={{
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 4px 12px rgba(0,0,0,0.12)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <PostCard post={post} />
            </div>
          ))
        )}
      </div>
    </div>
  );
}