import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  BadRequestException,
} from "@nestjs/common";
import { PostsService } from "./posts.service";
import { CreatePostSchema } from "./dto/create-post.dto";
import { QueryPostsSchema } from "./dto/query-posts.dto";

@Controller("posts")
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Post()
  async create(@Body() body: any) {
    const parsed = CreatePostSchema.safeParse(body);
    if (!parsed.success) {
      // ✅ Correct property is .issues, not .errors
      throw new BadRequestException(parsed.error.issues);
    }
    const post = await this.postsService.createPost(parsed.data);
    return { message: "Post created successfully", post };
  }

  @Get()
  async findAll(@Query() query: any) {
    const parsed = QueryPostsSchema.safeParse(query);
    if (!parsed.success) {
      throw new BadRequestException(parsed.error.issues);
    }
    return this.postsService.getAllPosts(parsed.data);
  }

  @Get("provider/:id")
  async findByProvider(@Param("id") id: string) {
    const providerId = parseInt(id);
    if (isNaN(providerId)) throw new BadRequestException("Invalid provider ID");
    return this.postsService.getPostsByProvider(providerId);
  }
}
