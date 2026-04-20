// FILE: src/proxy.ts
// PURPOSE: Clerk authentication proxy — protects routes that require sign-in.
//          (In Next.js 16+, this file is called proxy.ts instead of middleware.ts)
// OWNER NOTE: Add any routes that should require login to the matcher array.
//             Currently, /war-room requires auth. Phase 2 routes will be added here.

import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// Define which routes require authentication
const isProtectedRoute = createRouteMatcher([
  "/war-room(.*)",
  "/api/war-room(.*)",
  "/api/sessions(.*)",
]);

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    // Skip Next.js internals and static files
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
