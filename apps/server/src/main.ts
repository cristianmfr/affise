import { app } from "@/app";
import { env } from "@/common/env";

app.listen({ port: env.SERVER_PORT, hostname: env.SERVER_HOSTNAME });
