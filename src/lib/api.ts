// Central API configuration
// On Vercel: set NEXT_PUBLIC_API_URL in project settings
// Locally: falls back to http://localhost:3001
export const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
