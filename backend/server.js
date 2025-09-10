require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Post = require('./models/Post');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error("MONGO_URI not set in .env");
  process.exit(1);
}

mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(()=> console.log('Connected to MongoDB'))
  .catch(err => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });

// Create post
app.post('/api/posts', async (req, res) => {
  const { title, content, author } = req.body;
  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'Title must not be empty' });
  }
  if (!content || content.length < 20) {
    return res.status(400).json({ error: 'Content must be at least 20 characters' });
  }
  if (!author || author.trim() === '') {
    return res.status(400).json({ error: 'Author must not be empty' });
  }

  try {
    const post = new Post({ title: title.trim(), content, author: author.trim() });
    await post.save();
    return res.status(201).json(post);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error creating post' });
  }
});

// Get all posts (optional ?author=)
app.get('/api/posts', async (req, res) => {
  const { author } = req.query;
  const filter = {};
  if (author) filter.author = author;
  try {
    const posts = await Post.find(filter).sort({ createdAt: -1 });
    return res.json(posts);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error fetching posts' });
  }
});

// Get single post
app.get('/api/posts/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const post = await Post.findById(id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    return res.json(post);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error fetching post' });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
