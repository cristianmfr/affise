import { tags } from "@affise/db/schema";
import { getColumns } from "drizzle-orm";
import {
  createInsertSchema,
  createSelectSchema,
  createUpdateSchema,
} from "drizzle-orm/typebox-legacy";

const { userId, ...tagColumnsSchema } = getColumns(tags);
const { createdAt, updatedAt, ...upsertTagColumnsSchema } = tagColumnsSchema;

const tagInsertSchema = createInsertSchema(tags);
const tagSelectSchema = createSelectSchema(tags);
const tagUpdateSchema = createUpdateSchema(tags);

export {
  tagInsertSchema,
  tagSelectSchema,
  tagUpdateSchema,
  tagColumnsSchema,
  upsertTagColumnsSchema,
};
