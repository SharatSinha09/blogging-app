import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

export default function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(()=> {
    fetchPost();
    // eslint-disable-next-line
  }, [id]);

  async function fetchPost() {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE}/api/posts/${id}`);
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to fetch post');
      }
      const data = await res.json();
      setPost(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div style={{ padding: 24 }}>Loading post...</div>;
  if (error) return <div style={{ padding: 24, color: 'crimson' }}>{error} <div><Link to="/">Back</Link></div></div>;
  if (!post) return <div style={{ padding: 24 }}>No post found. <Link to="/">Back</Link></div>;

  return (
    <div style={{ maxWidth: 900, margin: '24px auto', padding: 12 }}>
      <h1>{post.title}</h1>
      <div style={{ color: '#666' }}>by {post.author} · {new Date(post.createdAt).toLocaleString()}</div>
      <div style={{ marginTop: 16, whiteSpace: 'pre-wrap' }}>{post.content}</div>
      <div style={{ marginTop: 18 }}>
        <Link to="/">Back to list</Link>
      </div>
    </div>
  );
}
