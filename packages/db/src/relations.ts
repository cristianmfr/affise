import { defineRelations } from "drizzle-orm";

import * as schema from "./schema";

const relations = defineRelations(schema, (r) => ({
  users: {
    accounts: r.many.accounts({
      from: r.users.id,
      to: r.accounts.userId,
    }),
    tags: r.many.tags({
      from: r.users.id,
      to: r.tags.userId,
    }),
  },
  accounts: {
    user: r.one.users({
      from: r.accounts.userId,
      to: r.users.id,
    }),
  },
  tags: {
    user: r.one.users({
      from: r.tags.userId,
      to: r.users.id,
    }),
  },
}));

export { relations };
