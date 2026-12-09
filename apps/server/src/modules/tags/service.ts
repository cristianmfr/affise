import { tags } from "@affise/db/schema";
import { and, asc, count, eq } from "drizzle-orm";

import { db } from "@/services/db";

import type {
  CreateTagRequest,
  QueryTagsRequest,
  UpdateTagRequest,
} from "./model";
import { tagColumnsSchema, upsertTagColumnsSchema } from "./schema";

abstract class TagsService {
  static async getPaginatedTags(userId: string, input: QueryTagsRequest) {
    const page = input.page ?? 1;
    const limit = input.limit ?? 10;
    const offset = (page - 1) * limit;

    const whereClause = eq(tags.userId, userId);

    const [items, [countRow]] = await Promise.all([
      db
        .select()
        .from(tags)
        .where(whereClause)
        .orderBy(asc(tags.createdAt), asc(tags.id))
        .limit(limit)
        .offset(offset),
      db.select({ total: count() }).from(tags).where(whereClause),
    ]);

    const total = countRow?.total ?? 0;
    const totalPages = Math.ceil(total / limit);

    return {
      data: items,
      meta: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      },
    };
  }

  static async getTagById(userId: string, tagId: string) {
    const [tag] = await db
      .select(tagColumnsSchema)
      .from(tags)
      .where(and(eq(tags.userId, userId), eq(tags.id, tagId)));

    if (!tag) {
      return null;
    }

    return tag;
  }

  static async createTag(userId: string, input: CreateTagRequest) {
    const [createdTag] = await db
      .insert(tags)
      .values({
        ...input,
        userId,
      })
      .returning(upsertTagColumnsSchema);

    if (!createdTag) {
      return null;
    }

    return createdTag;
  }

  static async updateTag(
    userId: string,
    tagId: string,
    input: UpdateTagRequest
  ) {
    const [updatedTag] = await db
      .update(tags)
      .set({
        ...input,
      })
      .where(and(eq(tags.userId, userId), eq(tags.id, tagId)))
      .returning(upsertTagColumnsSchema);

    if (!updatedTag) {
      return null;
    }

    return updatedTag;
  }

  static async deleteTag(userId: string, tagId: string) {
    const [deletedTag] = await db
      .delete(tags)
      .where(and(eq(tags.userId, userId), eq(tags.id, tagId)))
      .returning();

    if (!deletedTag) {
      return null;
    }

    return deletedTag;
  }
}

export { TagsService };
