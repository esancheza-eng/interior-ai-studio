import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Public routes
  const publicRoutes = ['/login', '/register', '/forgot-password'];
  const isPublicRoute = publicRoutes.some(route => pathname.startsWith(route));

  // Check for auth token (Firebase sets it in cookies in some setups, but we use client-side mostly)
  // For better protection, we can check a custom cookie or rely on client redirect
  // For now, we do soft protection + client-side guard

  // Redirect logged in users away from auth pages
  const token = request.cookies.get('firebase-auth-token')?.value; // Placeholder

  if (isPublicRoute && token) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Protect dashboard and app routes
  if (!isPublicRoute && pathname.startsWith('/dashboard') || pathname.startsWith('/clients') || pathname.startsWith('/projects') || pathname.startsWith('/ai-studio')) {
    // We will handle real protection on client with useAuth + redirect
    // This middleware can be enhanced later with Firebase Admin
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
