import { Elysia } from "elysia";

import { authMacro } from "@/middleware/auth-macro";

import { tagsModelPlugin } from "./model";
import { TagsService } from "./service";

const TagsController = new Elysia({ tags: ["Tags"], prefix: "/tags" })
  .use(authMacro)
  .use(tagsModelPlugin)
  .get(
    "/",
    async (context) => {
      const { query, status, user } = context;

      const result = await TagsService.getPaginatedTags(user.id, query);

      return status(200, result);
    },
    {
      auth: true,
      query: "tag.query.request",
      response: {
        200: "tag.query.response",
      },
    }
  )
  .get(
    "/:id",
    async (context) => {
      const { params, status, user } = context;

      const result = await TagsService.getTagById(user.id, params.id);

      if (!result) {
        return status(404, { message: "Tag not found." });
      }

      return status(200, result);
    },
    {
      auth: true,
      params: "tag.id.params.request",
      response: {
        200: "tag.response",
        404: "tag.error",
      },
    }
  )
  .post(
    "/",
    async (context) => {
      const { body, status, user } = context;

      const result = await TagsService.createTag(user.id, body);

      if (!result) {
        return status(403, { message: "Error when creating tag." });
      }

      return status(201, result);
    },
    {
      auth: true,
      body: "tag.create.request",
      response: {
        201: "tag.create.response",
        403: "tag.create.error",
      },
    }
  )
  .patch(
    "/:id",
    async (context) => {
      const { body, params, status, user } = context;

      const result = await TagsService.updateTag(user.id, params.id, body);

      if (!result) {
        return status(403, { message: "Error when updating tag." });
      }

      return status(201, result);
    },
    {
      auth: true,
      body: "tag.update.request",
      params: "tag.id.params.request",
      response: {
        201: "tag.update.response",
        403: "tag.update.error",
      },
    }
  )
  .delete(
    "/:id",
    async (context) => {
      const { params, status, user } = context;

      const result = await TagsService.deleteTag(user.id, params.id);

      if (!result) {
        return status(403, { message: "Error when deleting tag." });
      }

      return status(201, { message: "Tag deleted successfully." });
    },
    {
      auth: true,
      params: "tag.id.params.request",
      response: {
        201: "tag.delete.response",
        403: "tag.delete.error",
      },
    }
  );

export { TagsController };
