import { cors } from "@elysia/cors";
import { openapi } from "@elysia/openapi";
import { Elysia } from "elysia";
import { logixlysia } from "logixlysia";

import { env } from "@/common/env";
import { auth } from "@/services/auth";

import { TagsController } from "./modules/tags";

const app = new Elysia({
  serve: { maxRequestBodySize: env.MAX_BODY_SIZE },
})
  .use(
    logixlysia({
      config: {
        startupMessageFormat: "simple",
      },
    })
  )
  .use(
    cors({
      origin: env.CORS_ORIGIN,
      methods: ["GET", "POST", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization"],
      credentials: true,
    })
  )
  .use(
    openapi({
      documentation: {
        info: {
          title: "Affise RESTful API",
          version: "1.0.0",
          description: "A boilerplate service for Elysia",
        },
        servers: [
          {
            url: `http://${env.SERVER_HOSTNAME === "0.0.0.0" ? "localhost" : env.SERVER_HOSTNAME}:${env.SERVER_PORT}`,
            description: "Local development server",
          },
        ],
      },
      enabled: env.ENABLE_OPENAPI,
    })
  )
  .mount(auth.handler)
  .group("/api", (group) => group.use(TagsController));

export { app };
