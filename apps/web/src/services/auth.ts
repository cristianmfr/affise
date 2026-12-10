import { createAuthClient } from "better-auth/react";

export const auth = createAuthClient({
  basePath: "/api/auth",
  baseURL: process.env.NEXT_PUBLIC_SERVER_URL,
});
