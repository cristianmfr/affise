import Redis from "ioredis";

import { env } from "@/common/env";

const redis = new Redis({
  db: 0,
  host: env.REDIS_HOST,
  port: env.REDIS_PORT,
  password: env.REDIS_PASSWORD,
});

export { redis };
