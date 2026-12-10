import { NextResponse } from 'next/server';
import NextAuth from 'next-auth';
import { authOptions } from '../../../../lib/authOptions';

const nextAuthHandler = NextAuth(authOptions);

function unconfiguredResponse(request) {
  const { pathname } = new URL(request.url);
  if (pathname.endsWith('/providers')) {
    return NextResponse.json({});
  }
  if (pathname.endsWith('/session')) {
    return NextResponse.json(null);
  }
  return NextResponse.json({ error: 'Social authentication is not configured.' }, { status: 503 });
}

export async function GET(request, context) {
  if (!process.env.NEXTAUTH_SECRET && authOptions.providers.length === 0) {
    return unconfiguredResponse(request);
  }
  return nextAuthHandler(request, context);
}

export async function POST(request, context) {
  if (!process.env.NEXTAUTH_SECRET && authOptions.providers.length === 0) {
    return unconfiguredResponse(request);
  }
  return nextAuthHandler(request, context);
}
