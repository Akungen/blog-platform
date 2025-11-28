const Post = require('../models/Post');
const User = require('../models/User');

// Search posts by title, content or tags
const searchPosts = async (req, res) => {
  try {
    // Get search parameters from query string
    const { query, limit = 10, page = 1 } = req.query;

    // Return empty results if query is empty
    if (!query || query.trim().length === 0) {
      return res.json({
        message: 'Search results retrieved successfully',
        posts: [],
        total: 0,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: 0
      });
    }

    const searchQuery = query.trim();
    // Calculate how many posts to skip for pagination
    const skip = (page - 1) * limit;

    // Create case-insensitive regex for searching
    const searchRegex = new RegExp(searchQuery, 'i');

    // Find posts matching the search query in title, content or tags
    const posts = await Post.find({
      $or: [
        { title: searchRegex },
        { content: searchRegex },
        { tags: searchRegex }
      ]
    })
      .populate('author', 'username avatarUrl')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(skip);

    const total = await Post.countDocuments({
      $or: [
        { title: searchRegex },
        { content: searchRegex },
        { tags: searchRegex }
      ]
    });

    res.json({
      message: 'Search results retrieved successfully',
      posts: posts.map(post => ({
        id: post._id,
        title: post.title,
        content: post.content,
        author: post.author,
        tags: post.tags,
        upvotes: post.upvotes.length,
        downvotes: post.downvotes.length,
        createdAt: post.createdAt,
        updatedAt: post.updatedAt
      })),
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      pages: Math.ceil(total / limit)
    });
  } catch (error) {
    console.error('❌ Error searching posts:', error);
    res.status(500).json({ message: 'Error searching posts: ' + error.message });
  }
};

// Create new blog post
const createPost = async (req, res) => {
  try {
    // Get post data from request
    const { title, content, tags, coverImage } = req.body;
    // Get author ID from authenticated user (set by auth middleware)
    const authorId = req.user.userId;

    // Validate required fields
    if (!title || !content) {
      return res.status(400).json({ message: 'Заголовок и содержание обязательны' });
    }

    // Create new Post document
    const post = new Post({
      title,
      content,
      author: authorId,
      tags: tags || [], // default to empty array if no tags
      coverImage: coverImage || '' // default to empty string if no image
    });

    // Save to database
    await post.save();
    
    // Populate author details (replace ID with actual user data)
    await post.populate('author', 'username avatarUrl');
    
    console.log('Post successfully saved with ID:', post._id);

    res.status(201).json({
      message: 'Пост успешно создан!',
      post: {
        id: post._id,
        title: post.title,
        content: post.content,
        author: post.author,
        tags: post.tags,
        coverImage: post.coverImage,
        createdAt: post.createdAt,
        updatedAt: post.updatedAt
      }
    });

  } catch (error) {
    console.error('❌ Error creating post:', error);
    res.status(500).json({ message: 'Ошибка при создании поста: ' + error.message });
  }
};

const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate('author', 'username avatarUrl')
      .sort({ createdAt: -1 });

    const userId = req.user?.userId;

    res.json({
      message: 'Посты успешно получены',
      posts: posts.map(post => ({
        id: post._id,
        title: post.title,
        content: post.content,
        author: post.author,
        tags: post.tags,
        upvotes: post.upvotes.length,
        downvotes: post.downvotes.length,
        userUpvoted: userId ? post.upvotes.some(id => id.toString() === userId) : false,
        userDownvoted: userId ? post.downvotes.some(id => id.toString() === userId) : false,
        createdAt: post.createdAt,
        updatedAt: post.updatedAt
      }))
    });
  } catch (error) {
    console.error('❌ Error getting posts:', error);
    res.status(500).json({ message: 'Ошибка при получении постов: ' + error.message });
  }
};

const getPostById = async (req, res) => {
  try {
    const postId = req.params.id;
    
    if (!postId.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ message: 'Неверный формат ID поста' });
    }

    const post = await Post.findById(postId).populate('author', 'username avatarUrl');

    if (!post) {
      return res.status(404).json({ message: 'Пост не найден' });
    }

    res.json({
      message: 'Пост успешно получен',
      post: {
        id: post._id,
        title: post.title,
        content: post.content,
        author: post.author,
        tags: post.tags,
        upvotes: post.upvotes.length,
        downvotes: post.downvotes.length,
        userUpvoted: req.user ? post.upvotes.some(id => id.toString() === req.user.userId) : false,
        userDownvoted: req.user ? post.downvotes.some(id => id.toString() === req.user.userId) : false,
        createdAt: post.createdAt,
        updatedAt: post.updatedAt
      }
    });
  } catch (error) {
    console.error('❌ Error getting post:', error);
    res.status(500).json({ message: 'Ошибка при получении поста: ' + error.message });
  }
};

const deletePost = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.user.userId;

    if (!postId.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ message: 'Неверный формат ID поста' });
    }

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: 'Пост не найден' });
    }

    const user = await User.findById(userId);
    
    const isAuthor = post.author.toString() === userId;
    const isModerator = user.role === 'moderator' || user.role === 'admin';

    if (!isAuthor && !isModerator) {
      return res.status(403).json({ 
        message: 'Недостаточно прав для удаления этого поста' 
      });
    }

    await Post.findByIdAndDelete(postId);
    
    console.log('✅ Post deleted:', postId);
    res.json({ 
      message: 'Пост успешно удален',
      deletedPostId: postId
    });

  } catch (error) {
    console.error('❌ Error deleting post:', error);
    res.status(500).json({ message: 'Ошибка при удалении поста: ' + error.message });
  }
};

const getMyPosts = async (req, res) => {
  try {
    const userId = req.user.userId;
    
    const posts = await Post.find({ author: userId })
      .populate('author', 'username avatarUrl')
      .sort({ createdAt: -1 });

    res.json({
      message: 'Ваши посты успешно получены',
      posts: posts.map(post => ({
        id: post._id,
        title: post.title,
        content: post.content,
        author: post.author,
        tags: post.tags,
        createdAt: post.createdAt,
        updatedAt: post.updatedAt
      }))
    });
  } catch (error) {
    console.error('❌ Error getting user posts:', error);
    res.status(500).json({ message: 'Ошибка при получении постов: ' + error.message });
  }
};

const getPostsByAuthor = async (req, res) => {
  try {
    const { authorId } = req.params;
    
    if (!authorId.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ message: 'Неверный формат ID автора' });
    }

    const author = await User.findById(authorId).select('username avatarUrl');
    if (!author) {
      return res.status(404).json({ message: 'Автор не найден' });
    }

    const posts = await Post.find({ author: authorId })
      .populate('author', 'username avatarUrl')
      .sort({ createdAt: -1 });

    res.json({
      message: 'Посты автора успешно получены',
      author: {
        id: author._id,
        username: author.username,
        avatarUrl: author.avatarUrl
      },
      posts: posts.map(post => ({
        id: post._id,
        title: post.title,
        content: post.content,
        author: post.author,
        tags: post.tags,
        createdAt: post.createdAt,
        updatedAt: post.updatedAt
      })),
      total: posts.length
    });
  } catch (error) {
    console.error('❌ Error getting author posts:', error);
    res.status(500).json({ message: 'Ошибка при получении постов автора: ' + error.message });
  }
};

const votePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { voteType } = req.body; // 'up', 'down', or 'remove'
    const userId = req.user.userId;

    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({ message: 'Пост не найден' });
    }

    post.upvotes = post.upvotes.filter(id => id.toString() !== userId);
    post.downvotes = post.downvotes.filter(id => id.toString() !== userId);

    if (voteType === 'up') {
      post.upvotes.push(userId);
    } else if (voteType === 'down') {
      post.downvotes.push(userId);
    }

    await post.save();

    res.json({
      message: 'Голос учтен',
      upvotes: post.upvotes.length,
      downvotes: post.downvotes.length,
      userVote: voteType === 'remove' ? null : voteType
    });
  } catch (error) {
    console.error('❌ Error voting on post:', error);
    res.status(500).json({ message: 'Ошибка при голосовании: ' + error.message });
  }
};

module.exports = {
  searchPosts,
  createPost,
  getAllPosts,
  getPostById,
  deletePost,
  getMyPosts,
  getPostsByAuthor,
  votePost
};