import { Module } from "@nestjs/common";
import { PostsController } from "./posts.controller";
import { PostsService } from "./posts.service";
import { DrizzleService } from "../db/drizzle.service";

@Module({
  controllers: [PostsController],
  providers: [PostsService, DrizzleService],
})
export class PostsModule {}
