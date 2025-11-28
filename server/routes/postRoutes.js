const express = require('express');
const { 
  searchPosts,
  createPost, 
  getAllPosts, 
  getPostById, 
  deletePost,
  getMyPosts,
  getPostsByAuthor,
  votePost
} = require('../controllers/postController');
const authMiddleware = require('../middleware/auth');
const { optionalAuth } = require('../middleware/auth');

const router = express.Router();

router.get('/search', optionalAuth, searchPosts);

// GET /api/posts
router.get('/', optionalAuth, getAllPosts);

// GET /api/posts/my
router.get('/my', authMiddleware, getMyPosts);

// GET /api/posts/author/:authorId
router.get('/author/:authorId', getPostsByAuthor);

// GET /api/posts/:id
router.get('/:id', optionalAuth, getPostById);

// POST /api/posts
router.post('/', authMiddleware, createPost);

// POST /api/posts/:id/vote
router.post('/:id/vote', authMiddleware, votePost);

// DELETE /api/posts/:id
router.delete('/:id', authMiddleware, deletePost);

module.exports = router;