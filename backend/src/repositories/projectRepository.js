import pool from '../config/db.js';

const projectRepository = {
    async create(name, description, ownerId) {
        const connection = await pool.getConnection();
        try {
            await connection.beginTransaction();

            const [result] = await connection.execute(
                'INSERT INTO projects (name, description, owner_id) VALUES (?, ?, ?)',
                [name, description, ownerId]
            );
            
            const projectId = result.insertId;

            await connection.execute(
                'INSERT INTO project_members (project_id, user_id, role) VALUES (?, ?, ?)',
                [projectId, ownerId, 'admin']
            );

            await connection.commit();
            return projectId;
        } catch (error) {
            await connection.rollback();
            throw error;
        } finally {
            connection.release();
        }
    },

    async addMember(projectId, userId) {
        const [result] = await pool.execute(
            'INSERT INTO project_members (project_id, user_id) VALUES (?, ?)',
            [projectId, userId]
        );
        return result;
    },

    async findAllByUserId(userId) {
        const [rows] = await pool.execute(`
            SELECT p.*, pm.role 
            FROM projects p
            JOIN project_members pm ON p.id = pm.project_id
            WHERE pm.user_id = ?
        `, [userId]);
        return rows;
    },

    async isMember(projectId, userId) {
        const [rows] = await pool.execute(
            'SELECT * FROM project_members WHERE project_id = ? AND user_id = ?',
            [projectId, userId]
        );
        return rows.length > 0;
    },

    async getMembers(projectId) {
        const [rows] = await pool.execute(`
            SELECT u.id, u.username, u.public_tag 
            FROM users u
            JOIN project_members pm ON u.id = pm.user_id
            WHERE pm.project_id = ?
        `, [projectId]);
        return rows;
    },

    async delete(projectId, ownerId) {
        const [result] = await pool.execute(
            'DELETE FROM projects WHERE id = ? AND owner_id = ?',
            [projectId, ownerId]
        );
        return result.affectedRows > 0;
    }
};

export default projectRepository;
