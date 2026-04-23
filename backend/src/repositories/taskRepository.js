import pool from '../config/db.js';

const taskRepository = {
    async findAllByUserId(userId) {
        const [rows] = await pool.execute('SELECT * FROM tasks WHERE user_id = ? AND project_id IS NULL ORDER BY created_at DESC', [userId]);
        return rows;
    },

    async findAllByProjectId(projectId) {
        const [rows] = await pool.execute(`
            SELECT t.*, u.username as assignee_username, u.public_tag as assignee_tag
            FROM tasks t
            LEFT JOIN users u ON t.assigned_to = u.id
            WHERE t.project_id = ? 
            ORDER BY t.created_at DESC
        `, [projectId]);
        return rows;
    },

    async create(title, description, userId, projectId = null, assignedTo = null) {
        const [result] = await pool.execute(
            'INSERT INTO tasks (title, description, user_id, project_id, assigned_to) VALUES (?, ?, ?, ?, ?)',
            [title, description, userId, projectId, assignedTo]
        );
        return result.insertId;
    },

    async updateStatus(taskId, status) {
        const [result] = await pool.execute(
            'UPDATE tasks SET status = ? WHERE id = ?',
            [status, taskId]
        );
        return result.affectedRows > 0;
    },

    async delete(taskId) {
        const [result] = await pool.execute(
            'DELETE FROM tasks WHERE id = ?',
            [taskId]
        );
        return result.affectedRows > 0;
    }
};

export default taskRepository;
