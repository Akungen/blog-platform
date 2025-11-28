const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const postRoutes = require('./routes/postRoutes');
const externalApiRoutes = require('./routes/externalApi');

const app = express();
const PORT = process.env.PORT || 5000;

// Security middleware
app.use(helmet());

// Configure CORS to allow requests from frontend
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));

// Set up rate limiting to prevent DDoS and brute-force attacks
// General limiter: max 100 requests per 15 minutes per IP
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes in milliseconds
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Слишком много запросов с этого IP, попробуйте позже'
});

// Stricter rate limit for authentication endpoints
// Allows only 5 login attempts per 15 minutes
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: 'Слишком много попыток входа, попробуйте позже'
});

// Apply rate limiters to routes
app.use('/api/', limiter);
app.use('/api/auth/login', authLimiter);
app.use('/api/auth/register', authLimiter);

// Parse JSON request bodies (limit to 10mb to prevent large payload attacks)
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Function to connect to MongoDB Atlas database
const connectDB = async () => {
  try {
    // Check if connection string exists in environment variables
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is not defined in .env file');
    }

    // Connect to MongoDB using Mongoose
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Atlas connected successfully');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    console.log('⚠️  Server will continue with in-memory storage');
  }
};

connectDB();

app.use('/api/auth', authRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/external', externalApiRoutes);

app.get('/', (req, res) => {
  res.json({ 
    message: 'Hello from Blog API!',
    database: mongoose.connection.readyState === 1 ? 'MongoDB Connected' : 'In-Memory Storage'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📊 Database status: ${mongoose.connection.readyState === 1 ? 'Connected to MongoDB' : 'In-Memory Storage'}`);
});