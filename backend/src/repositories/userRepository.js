import pool from '../config/db.js';

const userRepository = {
    async findByEmail(email) {
        const [rows] = await pool.execute('SELECT * FROM users WHERE email = ?', [email]);
        return rows[0];
    },

    async create(username, email, hashedPassword) {
        const randomId = Math.floor(1000 + Math.random() * 9000);
        const publicTag = `${username}#${randomId}`;

        const [result] = await pool.execute(
            'INSERT INTO users (username, public_tag, email, password) VALUES (?, ?, ?, ?)',
            [username, publicTag, email, hashedPassword]
        );
        return result.insertId;
    },

    async findById(id) {
        const [rows] = await pool.execute('SELECT id, username, public_tag, email, created_at FROM users WHERE id = ?', [id]);
        return rows[0];
    },

    async findByTag(tag) {
        const [rows] = await pool.execute('SELECT id, username, public_tag, email FROM users WHERE public_tag = ?', [tag]);
        return rows[0];
    }
};

export default userRepository;
