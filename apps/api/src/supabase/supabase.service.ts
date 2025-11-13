import { OnModuleInit } from "@nestjs/common";
import { createClient, SupabaseClient } from "@supabase/supabase-js";


export class SupabaseService implements OnModuleInit {
    public supabase: SupabaseClient;

    constructor() {
        console.log('DATABASE_URL:', process.env.DATABASE_URL);

        this.supabase = createClient(
            
            process.env.SUPABASE_URL!,
            process.env.SUPABASE_KEY!,
            {
                auth: {
                    autoRefreshToken: true,
                    persistSession: true,
                },
            },
        );
    }

    async onModuleInit() {
        console.log("Supabase client initialized");
    }
}
