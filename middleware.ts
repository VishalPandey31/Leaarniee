import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

const SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'learniee-super-secret-key-2026'
);

// Yeh routes protect karne hain
const PROTECTED_ROUTES = ['/dashboard'];

// Yeh routes logged-in user ko nahi dikhne chahiye (agar logged in hai toh dashboard pe bhejo)
const AUTH_ROUTES = ['/login', '/signup'];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get('learniee_token')?.value;

  // ── Token valid hai? ────────────────────────────────────────────────────────
  let isValidToken = false;
  if (token) {
    try {
      await jwtVerify(token, SECRET);
      isValidToken = true;
    } catch {
      isValidToken = false; // Expired ya tampered token
    }
  }

  // ── Protected route pe jaana chahta hai bina login ke ──────────────────────
  const isProtected = PROTECTED_ROUTES.some(route => pathname.startsWith(route));
  if (isProtected && !isValidToken) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  // ── Already logged in hai, login/signup page pe kyun jaayega? ──────────────
  const isAuthRoute = AUTH_ROUTES.some(route => pathname.startsWith(route));
  if (isAuthRoute && isValidToken) {
    return NextResponse.redirect(new URL('/dashboard', req.url));
  }

  return NextResponse.next(); // Sab theek — aage jaane do
}

// Middleware sirf in routes pe chalega (performance optimization)
export const config = {
  matcher: ['/dashboard/:path*', '/login', '/signup'],
};
