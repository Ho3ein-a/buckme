import { Pool } from 'pg';

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: Number(process.env.DB_PORT) || 5432,
});


pool.on('error', (err: Error) => {
    console.error('Unexpected database error:', err);
});


export const connectDB = async (): Promise<void> => {

    const client = await pool.connect();

    try {
        await client.query('Select 1');

        console.log("Postgres is connected on port 5432");
    }

    finally {
        client.release();
    }
}

export default pool;
