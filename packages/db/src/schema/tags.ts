import * as p from "drizzle-orm/pg-core";

import { baseColumns } from "../utils/base-columns";
import { users } from "./users";

const tags = p.pgTable("tags", {
  ...baseColumns,
  name: p.text("name").notNull(),
  color: p.text("color").notNull(),
  userId: p
    .text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
});

export { tags };
