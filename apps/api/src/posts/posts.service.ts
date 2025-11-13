import { Injectable } from "@nestjs/common";
import { DrizzleService } from "../db/drizzle.service";
import { posts, slots } from "../db/schema";
import { eq, lte, sql } from "drizzle-orm";
import { CreatePostDto } from "./dto/create-post.dto";
import { QueryPostsDto } from "./dto/query-posts.dto";

@Injectable()
export class PostsService {
  constructor(private drizzle: DrizzleService) {}

  /**
   * Create a new post with optional available slots.
   */
  async createPost(data: CreatePostDto) {
    // ✅ Fixed: replaced 'cost' → 'hourlyRate'
    const [post] = await this.drizzle.db
      .insert(posts)
      .values({
        providerId: data.providerId,
        title: data.title,
        description: data.description,
        hourlyRate: data.hourlyRate, // ✅ correct field
      })
      .returning({ id: posts.id });

    // ✅ Create slots if provided
    if (data.slots && data.slots.length > 0) {
      await this.drizzle.db.insert(slots).values(
        data.slots.map((slot) => ({
          postId: post.id,
          startTime: new Date(slot.startTime),
          endTime: new Date(slot.endTime),
        }))
      );
    }

    return { message: "Post created successfully", postId: post.id };
  }

  /**
   * Fetch all posts with optional max hourly rate filter and pagination.
   */
  async getAllPosts(query: QueryPostsDto) {
    const { page, limit, maxCost } = query;
    const offset = (page - 1) * limit;

    // ✅ Fixed: use posts.hourlyRate instead of posts.cost
    const whereCondition =
      maxCost !== undefined ? lte(posts.hourlyRate, maxCost) : undefined;

    // ✅ Fetch posts + provider + slots
    const allPosts = await this.drizzle.db.query.posts.findMany({
      where: whereCondition ?? sql`TRUE`,
      with: {
        provider: true,
        slots: true,
      },
      limit,
      offset,
      orderBy: (posts, { desc }) => desc(posts.createdAt),
    });

    const [{ totalCount }] = await this.drizzle.db
      .select({ totalCount: sql<number>`count(*)` })
      .from(posts)
      .where(whereCondition ?? sql`TRUE`);

    const totalPages = Math.ceil(totalCount / limit) || 1;

    return { data: allPosts, totalPages };
  }

  /**
   * Fetch all posts created by a specific provider (including slots).
   */
  async getPostsByProvider(providerId: number) {
    const providerPosts = await this.drizzle.db.query.posts.findMany({
      where: (p, { eq }) => eq(p.providerId, providerId),
      with: {
        slots: true,
      },
      orderBy: (posts, { desc }) => desc(posts.createdAt),
    });

    return { data: providerPosts };
  }
}
