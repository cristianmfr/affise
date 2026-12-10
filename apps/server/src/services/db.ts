import { createDb } from "@affise/db";

import { env } from "@/common/env";

export const db = createDb(env);
