import { neon } from "@neondatabase/serverless";

// One shared connection helper. Reads the secret from the environment.
export const sql = neon(process.env.DATABASE_URL!);
