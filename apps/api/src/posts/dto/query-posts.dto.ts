import { z } from "zod";

export const QueryPostsSchema = z.object({
  page: z.coerce.number().default(1),
  limit: z.coerce.number().default(5),
  maxCost: z.coerce.number().optional(),
});

export type QueryPostsDto = z.infer<typeof QueryPostsSchema>;
