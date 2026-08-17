import { NextRequest, NextResponse } from 'next/server';
import { clearAuthCookie } from '@/lib/auth';

export async function GET(req: NextRequest) {
  const loginUrl = new URL('/login', req.url);
  return NextResponse.redirect(loginUrl);
}

export async function POST(req: NextRequest) {
  await clearAuthCookie();
  const loginUrl = new URL('/login', req.url);
  return NextResponse.redirect(loginUrl);
}
