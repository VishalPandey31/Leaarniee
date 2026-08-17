import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';

// Secret key — JWT sign karne ke liye (production mein env variable mein hoti hai)
const SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'learniee-super-secret-key-2026'
);

const COOKIE_NAME = 'learniee_token';

// ─── Token banao ───────────────────────────────────────────────────────────────
export async function signToken(payload: { id: number; name: string; email: string }) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })   // Algorithm: HMAC SHA-256
    .setIssuedAt()                            // Token kab bana
    .setExpirationTime('7d')                 // 7 din baad expire
    .sign(SECRET);
}

// ─── Token verify karo ─────────────────────────────────────────────────────────
export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, SECRET);
    return payload as { id: number; name: string; email: string };
  } catch {
    return null; // Invalid ya expired token
  }
}

// ─── Cookie mein token save karo ───────────────────────────────────────────────
export async function setAuthCookie(token: string) {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,    // JavaScript access nahi kar sakta (XSS protection)
    secure: false,     // Production mein true hoga (HTTPS ke liye)
    sameSite: 'lax',   // CSRF protection
    maxAge: 60 * 60 * 24 * 7, // 7 din seconds mein
    path: '/',
  });
}

// ─── Cookie se current user nikalo ─────────────────────────────────────────────
export async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) return null;

  return await verifyToken(token);
}

// ─── Cookie delete karo (logout) ───────────────────────────────────────────────
export async function clearAuthCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}
