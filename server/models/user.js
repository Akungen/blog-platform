const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

// Define schema for User collection
const UserSchema = new mongoose.Schema({
  username: { 
    type: String, 
    required: true, 
    unique: true, // no two users can have same username
    trim: true, // remove whitespace
    minlength: 3,
    maxlength: 30
  },
  email: { 
    type: String, 
    required: true, 
    unique: true, // no two users can have same email
    trim: true,
    lowercase: true // convert to lowercase before saving
  },
  passwordHash: { 
    type: String, 
    required: true 
  },
  avatarUrl: { 
    type: String, 
    default: '' // default empty string if no avatar
  },
  role: {
    type: String,
    enum: ['user', 'moderator', 'admin'], // only these values allowed
    default: 'user'
  }
}, { 
  timestamps: true // automatically add createdAt and updatedAt fields
});


UserSchema.pre('save', async function(next) {
  // Only hash password if it was modified
  if (!this.isModified('passwordHash')) return next();
  
  try {
    // Generate salt (random string added to password before hashing)
    const salt = await bcrypt.genSalt(10); // 10 rounds of salting
    // Hash the password with the salt
    this.passwordHash = await bcrypt.hash(this.passwordHash, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare provided password with hashed password in database
UserSchema.methods.comparePassword = async function(candidatePassword) {
  // bcrypt.compare handles the hashing and comparison
  return await bcrypt.compare(candidatePassword, this.passwordHash);
};

module.exports = mongoose.model('User', UserSchema);