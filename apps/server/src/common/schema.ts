import { t } from "elysia";

const errorResponse = <T extends string>(message: T) =>
  t.Object({
    message: t.Literal(message),
  });

const paginationMetadata = t.Object({
  page: t.Number(),
  limit: t.Number(),
  total: t.Number(),
  totalPages: t.Number(),
  hasNext: t.Boolean(),
  hasPrev: t.Boolean(),
});

export { errorResponse, paginationMetadata };
