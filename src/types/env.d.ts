// Environment Variables Type Declarations
// This file provides TypeScript type safety for environment variables

declare namespace NodeJS {
  interface ProcessEnv {
    // Football Data API Configuration
    FOOTBALL_DATA_API_KEY: string;
    FOOTBALL_DATA_API_URL: string;

    // Next.js Built-in Environment Variables
    NODE_ENV: "development" | "production" | "test";
    NEXT_PUBLIC_VERCEL_URL?: string;
    VERCEL_URL?: string;
  }
}
