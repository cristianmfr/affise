import { validateEnv } from "@affise/env/server";

const env = validateEnv(process.env);

export { env };
