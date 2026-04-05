export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: "admin" | "user";
  createdAt: Date;
}

export interface JWTPayload {
  userId: string;
  email: string;
  role: "admin" | "user";
  iat?: number;
  exp?: number;
}

export interface RegisterInput {
  name: string;
  email: string;
  role?: "admin" | "user";
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: Omit<User, "password">;
}