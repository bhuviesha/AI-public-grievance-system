import { type Request, type Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../config/prisma.js';
import { type AuthRequest } from '../middleware/auth.js';

const JWT_SECRET = process.env.JWT_SECRET || 'secret';

/**
 * POST /auth/register
 */
export const register = async (req: Request, res: Response) => {
  const { email, password, name } = req.body;

  if (!email || !password || !name) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }

  try {
    const lowEmail = email.toLowerCase();
    const existingUser = await prisma.user.findUnique({ where: { email: lowEmail } });
    if (existingUser) return res.status(400).json({ error: 'Email already registered' });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: { 
        email: lowEmail, 
        password: hashedPassword, 
        name,
        role: 'CITIZEN' 
      },
    });

    res.status(201).json({ message: 'User registered', userId: user.id });
  } catch (error) {
    console.error('Register Error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
};

/**
 * POST /auth/login
 */
export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Email and password are required' });

  try {
    const lowEmail = email.toLowerCase();
    
    // 1. Fetch user from DB
    const user = await prisma.user.findUnique({ where: { email: lowEmail } });

    if (!user) {
      console.log(`❌ [Login Fail]: User "${lowEmail}" not found in database.`);
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // 2. Compare password with DB hash
    // NOTE: This will fail if DB password is plain text or a corrupted hash
    const valid = await bcrypt.compare(password, user.password);
    
    if (!valid) {
      console.log(`❌ [Login Fail]: Password mismatch for ${lowEmail}.`);
      console.log(`💡 Tip: Ensure your DB password for this user is the correct Bcrypt hash.`);
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // 3. Generate JWT
    const token = jwt.sign(
      { id: user.id, role: user.role }, 
      JWT_SECRET, 
      { expiresIn: '1d' }
    );

    console.log(`✅ [Login Success]: ${user.name} (${user.role}) logged in.`);

    res.json({
      token,
      user: { id: user.id, email: user.email, name: user.name, role: user.role },
    });
  } catch (error) {
    console.error('💥 Login Error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
};

/**
 * GET /auth/me
 */
export const getMe = async (req: AuthRequest, res: Response) => {
  const userId = req.user?.id;
  if (!userId) return res.status(401).json({ error: 'Unauthorized' });

  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, name: true, role: true },
    });

    if (!user) return res.status(404).json({ error: 'User not found' });

    res.json(user);
  } catch (error) {
    console.error('GetMe Error:', error);
    res.status(500).json({ error: 'Failed to fetch user info' });
  }
};
