import { z } from "zod";
import { NEWS_CHANNELS } from "../ipc/channels";
import { defineInvoke } from "../ipc/contract";

export const newsProjects = ["majestic", "russiaonline"];

export const newsRegions = ["ru", "eu"];

export const newsTags = ["important", "update"];

export const newsListSortBy = ["dateDesc", "likesDesc", "viewsDesc"];

export const newsAttachmentTypes = ["image", "video"];

export const StatsSchema = z.object({
  views: z.number().int().nonnegative(),
  likes: z.number().int().nonnegative()
});

export const TagSchema = z.enum(newsTags);

export const AttachmentItemSchema = z.object({
  url: z.string()
});

export const AttachmentSchema = z.object({
  type: z.enum(newsAttachmentTypes),
  url: z.string().optional(),
  previewUrl: z.string().optional(),
  items: z.array(AttachmentItemSchema).optional()
});

export const IdSchema = z.number().int().positive();

export const ListItemSchema = z.object({
  id: IdSchema,
  title: z.string(),
  tags: z.array(TagSchema).nullable(),
  previewUrl: z.string(),
  liked: z.boolean(),
  stats: StatsSchema,
  // Дата публикации (ISO). Optional — косметика: один item без даты не валит ленту.
  publishedAt: z.string().optional()
});

export const ItemSchema = z.object({
  id: IdSchema,
  project: z.enum(newsProjects),
  region: z.enum(newsRegions),
  tags: z.array(TagSchema).nullable(),
  title: z.string(),
  content: z.string(),
  bannerUrl: z.string(),
  liked: z.boolean(),
  stats: StatsSchema,
  attachments: z.array(AttachmentSchema).nullable(),
  publishedAt: z.string()
});

export const ListResponseSchema = z.object({
  items: z.array(ListItemSchema),
  total: z.number().int().nonnegative(),
  limit: z.number().int().positive(),
  offset: z.number().int().nonnegative()
});

export const LikeResultSchema = z.object({
  likes: z.number().int().nonnegative()
});

export const NewsContract = {
  list: defineInvoke({
    channel: NEWS_CHANNELS.list,
    input: z.object({
      sortBy: z.enum(newsListSortBy),
      search: z.string().min(3).max(100).optional(),
      tags: z.array(TagSchema).optional(),
      limit: z.number().int().min(1).max(100).optional(),
      offset: z.number().int().nonnegative().optional()
    }),
    output: ListResponseSchema
  }),
  get: defineInvoke({
    channel: NEWS_CHANNELS.get,
    input: z.object({ id: IdSchema }),
    output: ItemSchema
  }),
  setLike: defineInvoke({
    channel: NEWS_CHANNELS.setLike,
    input: z.object({ id: IdSchema, liked: z.boolean() }),
    output: LikeResultSchema
  })
};
