import * as p from "drizzle-orm/pg-core";

import { baseColumns } from "../utils/base-columns";

const users = p.pgTable("users", {
  ...baseColumns,
  name: p.text("name").notNull(),
  email: p.text("email").notNull().unique(),
  emailVerified: p.boolean("email_verified").default(false).notNull(),
  image: p.text("image"),
});

export { users };
