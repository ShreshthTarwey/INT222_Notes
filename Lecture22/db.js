import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import pkg from 'pg';
const {Pool} = pkg;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootEnv = path.resolve(__dirname, '../.env');
if (typeof process.loadEnvFile === 'function' && fs.existsSync(rootEnv)) {
    process.loadEnvFile(rootEnv);
}

const pool = new Pool({
    user: process.env.PG_USER || 'postgres',
    host: process.env.PG_HOST || 'localhost',
    database: process.env.PG_DATABASE_TEST || 'testdb',
    password: process.env.PG_PASSWORD_TEST,
    port: Number(process.env.PG_PORT || 5432)
});

export default pool;