import { bool, cleanEnv, makeValidator, port, str, url } from "envalid";

const posInt = makeValidator<number>((input) => {
  const n = Number(input);
  if (!Number.isSafeInteger(n) || n < 1) {
    throw new Error("Expected a positive integer");
  }
  return n;
});

function validateEnv(processEnv: NodeJS.ProcessEnv) {
  return cleanEnv(processEnv, {
    NODE_ENV: str({
      choices: ["development", "test", "production", "staging"],
      default: "development",
    }),

    LOG_LEVEL: str({
      choices: ["info", "debug", "warn", "error", "fatal", "trace", "silent"],
      default: "debug",
    }),

    SERVER_HOSTNAME: str({ default: "localhost" }),
    SERVER_PORT: port({ default: 4000 }),

    DB_CONNECTION: str({ default: "postgresql" }),

    DB_HOST: str({ default: "localhost" }),
    DB_PORT: port({ default: 5432 }),
    DB_DATABASE: str({ default: "postgres" }),
    DB_USERNAME: str({ default: "username" }),
    DB_PASSWORD: str({ default: "password" }),
    DB_SSLMODE: bool({ default: false }),

    REDIS_HOST: str({ default: "localhost" }),
    REDIS_PORT: port({ default: 5432 }),
    REDIS_PASSWORD: str({ default: "password" }),

    BETTER_AUTH_SECRET: str({ default: "default-better-auth-secret" }),
    BETTER_AUTH_URL: url({ default: "http://localhost:4000" }),

    RESEND_API_KEY: str({ default: "default-resend-api-secret" }),

    CORS_ORIGIN: url({ default: "http://localhost:3000" }),

    MAX_BODY_SIZE: posInt({ default: 1024 * 1024 }),

    ENABLE_OPENAPI: bool({ default: true }),
  });
}

type Env = ReturnType<typeof validateEnv>;

export { validateEnv, type Env };
