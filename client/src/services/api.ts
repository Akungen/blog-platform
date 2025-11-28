import axios from 'axios';
import { AuthResponse, LoginData, RegisterData, CreatePostData, Post, User } from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data: RegisterData): Promise<AuthResponse> => 
    api.post('/auth/register', data).then(response => response.data),
  
  login: (data: LoginData): Promise<AuthResponse> => 
    api.post('/auth/login', data).then(response => response.data),
};

export const postsAPI = {
  getAllPosts: (): Promise<{ posts: Post[] }> => 
    api.get('/posts').then(response => response.data),
  
  getPostById: (id: string): Promise<{ post: Post }> => 
    api.get(`/posts/${id}`).then(response => response.data),
  
  createPost: (data: CreatePostData): Promise<{ post: Post }> => 
    api.post('/posts', data).then(response => response.data),
  
  deletePost: (id: string): Promise<{ message: string }> => 
    api.delete(`/posts/${id}`).then(response => response.data),
  
  searchPosts: (query: string, page: number = 1, limit: number = 10): Promise<{ posts: Post[], total: number, pages: number }> => 
    api.get('/posts/search', { params: { query, page, limit } }).then(response => response.data),
  
  getPostsByAuthor: (authorId: string): Promise<{ posts: Post[], author: User, total: number }> => 
    api.get(`/posts/author/${authorId}`).then(response => response.data),
  
  votePost: (id: string, voteType: 'up' | 'down' | 'remove'): Promise<{ upvotes: number, downvotes: number, userVote: string | null }> =>
    api.post(`/posts/${id}/vote`, { voteType }).then(response => response.data),
};

export default api;