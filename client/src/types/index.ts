export interface User {
  id?: string;
  _id?: string;
  username: string;
  email?: string;
  avatarUrl: string;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  author: User;
  tags: string[];
  coverImage?: string;
  upvotes: number;
  downvotes: number;
  userUpvoted?: boolean;
  userDownvoted?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  message: string;
  token: string;
  user: User;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
}

export interface CreatePostData {
  title: string;
  content: string;
  tags?: string[];
  coverImage?: string;
}