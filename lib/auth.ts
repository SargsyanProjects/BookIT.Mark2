import { NextRequest, NextResponse } from "next/server"
import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"
import { UserRole } from "@prisma/client"
import { prisma } from "./prisma"

const JWT_SECRET = process.env.JWT_SECRET || "fallback-secret-change-me"

export interface JWTPayload {
  userId: string
  email: string
  role: UserRole
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

export async function verifyPassword(
  password: string,
  hashedPassword: string
): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

export function generateToken(payload: JWTPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" })
}

export function verifyToken(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload
  } catch {
    return null
  }
}

export async function getCurrentUser(
  request: NextRequest | { cookies: { get: (name: string) => { value: string } | undefined } }
): Promise<JWTPayload | null> {
  const token = request.cookies.get("token")?.value
  if (!token) return null
  return verifyToken(token)
}

export async function getCurrentUserFromCookies(
  cookies: any
): Promise<JWTPayload | null> {
  const token = cookies.get("token")?.value
  if (!token) return null
  return verifyToken(token)
}

export function setAuthCookie(response: NextResponse, token: string) {
  response.cookies.set("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: "/",
  })
}

export function clearAuthCookie(response: NextResponse) {
  response.cookies.delete("token")
}

export async function requireAuth(
  request: NextRequest | { cookies: { get: (name: string) => { value: string } | undefined } },
  allowedRoles?: UserRole[]
): Promise<JWTPayload | null> {
  const user = await getCurrentUser(request)
  if (!user) return null
  if (allowedRoles && !allowedRoles.includes(user.role)) return null
  return user
}

