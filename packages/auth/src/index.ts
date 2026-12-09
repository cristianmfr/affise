import type { Database } from "@affise/db";
import * as schema from "@affise/db/schema";
import type { Env } from "@affise/env/server";
import { redisStorage } from "@better-auth/redis-storage";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import type Redis from "ioredis";

interface AuthConfig {
  database: Database;
  storage: Redis;
  env: Env;
  onSendEmail: (email: string, url: string) => Promise<void>;
}

function createAuth({ database, storage, env, onSendEmail }: AuthConfig) {
  return betterAuth({
    database: drizzleAdapter(database, {
      provider: "pg",
      usePlural: true,
      schema,
    }),

    secondaryStorage: redisStorage({
      client: storage,
      keyPrefix: "affise-auth:",
    }),

    secret: env.BETTER_AUTH_SECRET,
    baseURL: env.BETTER_AUTH_URL,
    trustedOrigins: [env.CORS_ORIGIN],
    basePath: "/api/auth",

    emailAndPassword: {
      enabled: true,
      requireEmailVerification: true,
      password: {
        hash: (password) => Bun.password.hash(password),
        verify: ({ password, hash }) => Bun.password.verify(password, hash),
      },
    },

    emailVerification: {
      sendOnSignUp: true,
      autoSignInAfterVerification: true,
      sendVerificationEmail: async ({ url, user: { email } }) => {
        return await onSendEmail(email, url);
      },
    },

    session: {
      expiresIn: 60 * 60 * 24 * 7,
      updateAge: 60 * 60 * 24,
      cookieCache: {
        enabled: true,
        maxAge: 60 * 15,
      },
    },

    advanced: {
      cookiePrefix: "affise",
      database: {
        generateId: false,
      },
      defaultCookieAttributes: {
        sameSite: "none",
        secure: true,
        httpOnly: true,
      },
    },
  });
}

type Session = ReturnType<typeof createAuth>["$Infer"]["Session"];

export { createAuth, type Session };
