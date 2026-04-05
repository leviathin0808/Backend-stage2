import { Request, Response } from "express";
import { hashPassword, comparePassword } from "../utils/hashing";
import { generateToken } from "../utils/jwt";
import {
  validateRegisterInput,
  validateLoginInput,
} from "../utils/validation";
import { UserStore } from "../models/user.model";
import { RegisterInput, LoginInput } from "../types";

// POST /register
export async function register(req: Request, res: Response): Promise<void> {
  try {
    const input: RegisterInput = req.body;

    const validation = validateRegisterInput(input);
    if (!validation.isValid) {
      res.status(400).json({
        success: false,
        message: "Validasi gagal",
        errors: validation.errors,
      });
      return;
    }

    const existingUser = await UserStore.findByEmail(input.email);
    if (existingUser) {
      res.status(409).json({
        success: false,
        message: "Email sudah terdaftar",
      });
      return;
    }

    const hashedPassword = await hashPassword(input.password);

    const newUser = await UserStore.create({
      name: input.name.trim(),
      email: input.email.toLowerCase(),
      password: hashedPassword,
      role: input.role ?? "user",
    });

    const { password: _, ...userWithoutPassword } = newUser;

    res.status(201).json({
      success: true,
      message: "Registrasi berhasil",
      data: { user: userWithoutPassword },
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

// POST /login
export async function login(req: Request, res: Response): Promise<void> {
  try {
    const input: LoginInput = req.body;

    const validation = validateLoginInput(input);
    if (!validation.isValid) {
      res.status(400).json({
        success: false,
        message: "Validasi gagal",
        errors: validation.errors,
      });
      return;
    }

    const user = await UserStore.findByEmail(input.email);
    if (!user) {
      res.status(401).json({
        success: false,
        message: "Email atau password salah",
      });
      return;
    }

    const isPasswordValid = await comparePassword(input.password, user.password);
    if (!isPasswordValid) {
      res.status(401).json({
        success: false,
        message: "Email atau password salah",
      });
      return;
    }

    const token = generateToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    const { password: _, ...userWithoutPassword } = user;

    res.status(200).json({
      success: true,
      message: "Login berhasil",
      data: {
        token,
        user: userWithoutPassword,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

// GET /profile
export async function getProfile(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
      return;
    }

    const user = await UserStore.findById(userId);

    if (!user) {
      res.status(404).json({
        success: false,
        message: "User tidak ditemukan",
      });
      return;
    }

    const { password: _, ...userWithoutPassword } = user;

    res.status(200).json({
      success: true,
      data: { user: userWithoutPassword },
    });
  } catch (error) {
    console.error("Get profile error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

// GET /admin/users
export async function getAllUsers(req: Request, res: Response): Promise<void> {
  try {
    const users = await UserStore.findAll();
    const usersWithoutPassword = users.map(({ password: _, ...u }) => u);

    res.status(200).json({
      success: true,
      data: {
        users: usersWithoutPassword,
        total: usersWithoutPassword.length,
      },
    });
  } catch (error) {
    console.error("Get all users error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}