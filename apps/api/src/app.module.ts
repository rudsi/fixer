import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { SupabaseService } from './supabase/supabase.service';
import { DrizzleModule } from './db/drizzle.module';
import { PostsModule } from './posts/posts.module';

@Module({
  imports: [ ConfigModule.forRoot({isGlobal: true, envFilePath: '.env'}), DrizzleModule, AuthModule, PostsModule],
  controllers: [AppController],
  providers: [AppService, SupabaseService],
})
export class AppModule {}
