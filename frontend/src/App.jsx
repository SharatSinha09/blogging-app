import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const API_BASE =
  import.meta.env.VITE_API_BASE || "https://blogging-app-69eb.onrender.com";

export default function App() {
  const [posts, setPosts] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [filterAuthor, setFilterAuthor] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ title: "", content: "", author: "" });
  const navigate = useNavigate();

  useEffect(() => {
    fetchPosts();
  }, [filterAuthor]);

  async function fetchPosts() {
    setLoading(true);
    setError("");
    try {
      const q = filterAuthor
        ? `?author=${encodeURIComponent(filterAuthor)}`
        : "";
      const res = await fetch(`${API_BASE}/api/posts${q}`);
      if (!res.ok) throw new Error("Failed to fetch posts");
      const data = await res.json();
      setPosts(data);
      const unique = [...new Set(data.map((p) => p.author))];
      setAuthors(unique);
    } catch (err) {
      setError(err.message || "Error fetching posts");
    } finally {
      setLoading(false);
    }
  }

  async function handleCreate(e) {
    e.preventDefault();
    setError("");
    if (!form.title.trim()) return setError("Title is required");
    if (form.content.length < 20)
      return setError("Content must be at least 20 characters");
    if (!form.author.trim()) return setError("Author is required");

    try {
      const res = await fetch(`${API_BASE}/api/posts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to create post");
      }
      const created = await res.json();
      navigate(`/posts/${created._id}`);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div
      style={{
        maxWidth: 900,
        margin: "24px auto",
        padding: 12,
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1>Blogging App</h1>

      <section style={{ marginBottom: 24 }}>
        <h2>Create Post</h2>
        <form onSubmit={handleCreate}>
          <div>
            <input
              placeholder="Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              style={{ width: "100%", padding: 8 }}
            />
          </div>
          <div style={{ marginTop: 8 }}>
            <input
              placeholder="Author"
              value={form.author}
              onChange={(e) => setForm({ ...form, author: e.target.value })}
              style={{ width: "100%", padding: 8 }}
            />
          </div>
          <div style={{ marginTop: 8 }}>
            <textarea
              placeholder="Content (min 20 chars)"
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              rows={6}
              style={{ width: "100%", padding: 8 }}
            />
          </div>
          <div style={{ marginTop: 8 }}>
            <button type="submit">Create</button>
          </div>
          {error && (
            <div style={{ color: "crimson", marginTop: 8 }}>{error}</div>
          )}
        </form>
      </section>

      <section>
        <h2>All Posts</h2>
        <div style={{ marginBottom: 12 }}>
          <label>Filter by author: </label>
          <select
            value={filterAuthor}
            onChange={(e) => setFilterAuthor(e.target.value)}
          >
            <option value="">-- All --</option>
            {authors.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
          {filterAuthor && (
            <button
              onClick={() => setFilterAuthor("")}
              style={{ marginLeft: 8 }}
            >
              Clear
            </button>
          )}
        </div>

        {loading ? (
          <div>Loading posts...</div>
        ) : error ? (
          <div style={{ color: "crimson" }}>{error}</div>
        ) : posts.length === 0 ? (
          <div>No posts yet.</div>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {posts.map((p) => (
              <li
                key={p._id}
                style={{ borderBottom: "1px solid #eee", padding: 12 }}
              >
                <Link
                  to={`/posts/${p._id}`}
                  style={{ fontSize: 18, fontWeight: 600 }}
                >
                  {p.title}
                </Link>
                <div style={{ fontSize: 13, color: "#666" }}>
                  by {p.author} · {new Date(p.createdAt).toLocaleString()}
                </div>
                <p style={{ marginTop: 8 }}>
                  {p.content.slice(0, 180)}
                  {p.content.length > 180 ? "…" : ""}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
