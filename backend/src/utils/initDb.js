import pool from '../config/db.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const initDb = async () => {
    try {
        const sqlPath = path.join(__dirname, '../../schema.sql');
        let sql = fs.readFileSync(sqlPath, 'utf8');

        if (process.env.DB_NAME) {
            sql = sql.replace(/\${DB_NAME}/g, process.env.DB_NAME);
        }

        const statements = sql
            .split(';')
            .map(s => s.trim())
            .filter(s => s.length > 0);

        console.log('Initializing database...');
        for (const statement of statements) {
            await pool.query(statement);
        }

        console.log('Database initialized successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error initializing database:', error);
        process.exit(1);
    }
};

initDb();
