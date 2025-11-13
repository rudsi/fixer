import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';

@Injectable()
export class DrizzleService implements OnModuleInit, OnModuleDestroy {
  private pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });
  public db = drizzle(this.pool, { schema });

  async onModuleInit() {
    await this.pool.connect();
    console.log('Database connected via Drizzle');
  }

  async onModuleDestroy() {
    await this.pool.end();
  }
}

export default DrizzleService;