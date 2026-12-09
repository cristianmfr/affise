import { Elysia, t } from "elysia";

import { errorResponse, paginationMetadata } from "@/common/schema";

import { tagInsertSchema, tagSelectSchema, tagUpdateSchema } from "./schema";

namespace TagsModel {
  export const tagResponse = t.Omit(tagSelectSchema, ["userId"]);
  export const tagError = errorResponse("Tag not found.");

  export const tagIdParamsRequest = t.Object({
    id: t.String({ format: "uuid" }),
  });

  export const queryTagsRequest = t.Object({
    page: t.Number({ minimum: 1, default: 1 }),
    limit: t.Number({ minimum: 1, maximum: 100, default: 10 }),
  });

  export const queryTagsResponse = t.Object({
    data: t.Array(t.Omit(tagSelectSchema, ["userId"])),
    meta: paginationMetadata,
  });

  export const createTagRequest = t.Omit(tagInsertSchema, [
    "id",
    "userId",
    "createdAt",
    "updatedAt",
  ]);

  export const createTagResponse = t.Omit(tagSelectSchema, [
    "userId",
    "createdAt",
    "updatedAt",
  ]);

  export const createTagError = errorResponse("Error when creating tag.");

  export const updateTagRequest = t.Omit(tagUpdateSchema, [
    "id",
    "userId",
    "createdAt",
    "updatedAt",
  ]);

  export const updateTagResponse = t.Omit(tagSelectSchema, [
    "userId",
    "createdAt",
    "updatedAt",
  ]);

  export const updateTagError = errorResponse("Error when updating tag.");

  export const deleteTagResponse = t.Object({
    message: t.Literal("Tag deleted successfully."),
  });

  export const deleteTagError = errorResponse("Error when deleting tag.");
}

type TagResponse = typeof TagsModel.tagResponse.static;
type TagIdParamsRequest = typeof TagsModel.tagIdParamsRequest.static;
type QueryTagsRequest = typeof TagsModel.queryTagsRequest.static;
type QueryTagsResponse = typeof TagsModel.queryTagsResponse.static;
type CreateTagRequest = typeof TagsModel.createTagRequest.static;
type CreateTagResponse = typeof TagsModel.createTagResponse.static;
type CreateTagError = typeof TagsModel.createTagError.static;
type UpdateTagRequest = typeof TagsModel.updateTagRequest.static;
type UpdateTagResponse = typeof TagsModel.updateTagResponse.static;
type UpdateTagError = typeof TagsModel.updateTagError.static;
type DeleteTagResponse = typeof TagsModel.deleteTagResponse.static;
type DeleteTagError = typeof TagsModel.deleteTagError.static;

const tagsModelPlugin = new Elysia().model({
  "tag.response": TagsModel.tagResponse,
  "tag.error": TagsModel.tagError,
  "tag.id.params.request": TagsModel.tagIdParamsRequest,
  "tag.query.request": TagsModel.queryTagsRequest,
  "tag.query.response": TagsModel.queryTagsResponse,
  "tag.create.request": TagsModel.createTagRequest,
  "tag.create.response": TagsModel.createTagResponse,
  "tag.create.error": TagsModel.createTagError,
  "tag.update.request": TagsModel.updateTagRequest,
  "tag.update.response": TagsModel.updateTagResponse,
  "tag.update.error": TagsModel.updateTagError,
  "tag.delete.response": TagsModel.deleteTagResponse,
  "tag.delete.error": TagsModel.deleteTagError,
});

export {
  tagsModelPlugin,
  TagsModel,
  type TagResponse,
  type TagIdParamsRequest,
  type QueryTagsRequest,
  type QueryTagsResponse,
  type CreateTagRequest,
  type CreateTagResponse,
  type CreateTagError,
  type UpdateTagRequest,
  type UpdateTagResponse,
  type UpdateTagError,
  type DeleteTagResponse,
  type DeleteTagError,
};
