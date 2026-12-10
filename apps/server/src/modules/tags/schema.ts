import { tags } from "@affise/db/schema";
import { getColumns } from "drizzle-orm";
import {
  createInsertSchema,
  createSelectSchema,
  createUpdateSchema,
} from "drizzle-orm/typebox-legacy";

export const { userId, ...tagColumnsSchema } = getColumns(tags);
export const { createdAt, updatedAt, ...upsertTagColumnsSchema } =
  tagColumnsSchema;

export const tagInsertSchema = createInsertSchema(tags);
export const tagSelectSchema = createSelectSchema(tags);
export const tagUpdateSchema = createUpdateSchema(tags);
