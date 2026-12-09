import { createDb } from "@affise/db";

import { env } from "@/common/env";

const db = createDb(env);

export { db };
