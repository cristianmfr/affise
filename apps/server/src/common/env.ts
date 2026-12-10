import { validateEnv } from "@affise/env/server";

export const env = validateEnv(process.env);
