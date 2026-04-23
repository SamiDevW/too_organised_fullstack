import taskRepository from '../repositories/taskRepository.js';
import projectRepository from '../repositories/projectRepository.js';

const taskController = {
    getTasks: async (req, res) => {
        const { projectId } = req.query;

        if (projectId) {
            const isMember = await projectRepository.isMember(projectId, req.user.id);
            if (!isMember) {
                return res.status(403).json({ message: 'Unauthorized to view tasks for this project' });
            }
            const tasks = await taskRepository.findAllByProjectId(projectId);
            return res.json(tasks);
        }

        const tasks = await taskRepository.findAllByUserId(req.user.id);
        res.json(tasks);
    },

    createTask: async (req, res) => {
        const { title, description, projectId, assignedTo } = req.body;

        if (projectId) {
            const isMember = await projectRepository.isMember(projectId, req.user.id);

            if (!isMember) {
                return res.status(403).json({ message: 'Unauthorized to create tasks for this project' });
            }
        }

        const taskId = await taskRepository.create(title, description, req.user.id, projectId, assignedTo);

        res.status(201).json({ message: 'Task created', taskId });
    },

    updateTaskStatus: async (req, res) => {
        const { status } = req.body;
        if (!['todo', 'in_progress', 'done'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }
        const success = await taskRepository.updateStatus(req.params.id, status);
        if (!success) {
            return res.status(404).json({ message: 'Task not found' });
        }

        res.json({ message: 'Task updated successfully' });
    },

    deleteTask: async (req, res) => {
        const success = await taskRepository.delete(req.params.id);
        if (!success) {
            return res.status(404).json({ message: 'Task not found' });
        }

        res.json({ message: 'Task deleted successfully' });
    }
};

export default taskController;
