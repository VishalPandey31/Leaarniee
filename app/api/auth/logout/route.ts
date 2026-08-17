import { NextResponse } from 'next/server';
import { clearAuthCookie } from '@/lib/auth';

// GET — browser se seedha /api/auth/logout khola → /login pe bhejo
export async function GET() {
  return NextResponse.redirect(new URL('/login', 'https://learniee-zeta.vercel.app'));
}

export async function POST() {
  await clearAuthCookie();
  return NextResponse.redirect(new URL('/login', 'https://learniee-zeta.vercel.app'));
}
