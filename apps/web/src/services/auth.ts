import { createAuthClient } from "better-auth/react";

const auth = createAuthClient({
  basePath: "/api/auth",
  baseURL: process.env.NEXT_PUBLIC_SERVER_URL,
});

export { auth };
