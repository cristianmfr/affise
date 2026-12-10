import { t } from "elysia";

export const errorResponse = <T extends string>(message: T) =>
  t.Object({
    message: t.Literal(message),
  });

export const paginationMetadata = t.Object({
  page: t.Number(),
  limit: t.Number(),
  total: t.Number(),
  totalPages: t.Number(),
  hasNext: t.Boolean(),
  hasPrev: t.Boolean(),
});
