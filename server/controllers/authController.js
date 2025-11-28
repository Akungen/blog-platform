const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');

// User registration handler
const register = async (req, res) => {
  try {
    // Log that registration was called (for debugging)
    console.log('Register endpoint called');
    
    // Get user data from request body
    const { username, email, password } = req.body;
    console.log('Received registration data:', { username, email, password: '***' });

    // Check if all fields are provided
    if (!username || !email || !password) {
      return res.status(400).json({ 
        message: 'Все поля обязательны для заполнения' 
      });
    }

    // Validate password length (minimum 6 characters)
    if (password.length < 6) {
      return res.status(400).json({ 
        message: 'Пароль должен быть не менее 6 символов' 
      });
    }
    
    // Validate email format using regex pattern
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        message: 'Неверный формат email' 
      });
    }

    // Check if user with this email or username already exists in database
    const existingUser = await User.findOne({ 
      $or: [{ email }, { username }] 
    });
    
    if (existingUser) {
      return res.status(400).json({ 
        message: 'Пользователь с таким email или именем уже существует' 
      });
    }

    // Generate unique avatar URL using DiceBear API
    // This creates a random avatar based on username
    const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`;

    // Create new user object (password will be hashed automatically by model)
    const user = new User({
      username,
      email,
      passwordHash: password,
      avatarUrl
    });

    // Save user to database
    await user.save();
    console.log('User successfully saved to MongoDB with ID:', user._id);

    // Create JWT token for authentication
    // Token expires in 30 days
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.status(201).json({
      message: 'Регистрация успешна!',
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        avatarUrl: user.avatarUrl
      }
    });

  } catch (error) {
    console.error('Error during registration:', error);
    
    // Handle duplicate key error (MongoDB error code 11000)
    // This happens when email or username already exists
    if (error.code === 11000) {
      return res.status(400).json({ 
        message: 'Пользователь с таким email или именем уже существует' 
      });
    }
    
    res.status(500).json({ message: 'Ошибка сервера: ' + error.message });
  }
};

// User login handler
const login = async (req, res) => {
  try {
    // Extract email and password from request
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ message: 'Email и пароль обязательны' });
    }

    // Find user in database by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Неверный email или пароль' });
    }

    // Verify password using bcrypt comparison (from User model)
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: 'Неверный email или пароль' });
    }

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.json({
      message: 'Вход выполнен успешно!',
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        avatarUrl: user.avatarUrl
      }
    });

  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ message: 'Ошибка сервера: ' + error.message });
  }
};

module.exports = {
  register,
  login
};