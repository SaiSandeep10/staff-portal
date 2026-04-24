const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Post = require('../models/Post');
const multer = require('multer');
const path = require('path');

// Multer setup for image uploads
const storage = multer.diskStorage({
  destination: './uploads/',
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// @route GET /api/posts - Get all posts
router.get('/', auth, async (req, res) => {
  try {
    const { department } = req.query;
    const filter = department ? { department } : {};
    const posts = await Post.find(filter)
      .populate('user', 'name department designation avatar')
      .sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// @route POST /api/posts - Create a post
router.post('/', auth, upload.single('image'), async (req, res) => {
  try {
    const { title, content, department } = req.body;
    const post = new Post({
      user: req.user.id,
      title,
      content,
      department,
      image: req.file ? `/uploads/${req.file.filename}` : ''
    });
    await post.save();
    await post.populate('user', 'name department designation avatar');
    res.json(post);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// @route DELETE /api/posts/:id - Delete a post
router.delete('/:id', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ msg: 'Post not found' });
    if (post.user.toString() !== req.user.id)
      return res.status(403).json({ msg: 'Not authorized' });
    await post.deleteOne();
    res.json({ msg: 'Post deleted' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// @route PUT /api/posts/like/:id - Like / Unlike a post
router.put('/like/:id', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    const alreadyLiked = post.likes.includes(req.user.id);
    if (alreadyLiked) {
      post.likes = post.likes.filter(id => id.toString() !== req.user.id);
    } else {
      post.likes.push(req.user.id);
    }
    await post.save();
    res.json({ likes: post.likes });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// @route POST /api/posts/comment/:id - Add comment
router.post('/comment/:id', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    post.comments.unshift({ user: req.user.id, text: req.body.text, name: req.user.name });
    await post.save();
    res.json(post.comments);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;