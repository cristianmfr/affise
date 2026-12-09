import type { Env } from "@affise/env/server";
import { drizzle } from "drizzle-orm/node-postgres";

import { relations } from "./relations";

function createDb(env: Env) {
  return drizzle({
    connection: {
      host: env.DB_HOST,
      port: env.DB_PORT,
      database: env.DB_DATABASE,
      user: env.DB_USERNAME,
      password: env.DB_PASSWORD,
    },
    relations,
  });
}

type Database = ReturnType<typeof createDb>;

export { createDb, type Database };
