import projectRepository from '../repositories/projectRepository.js';
import userRepository from '../repositories/userRepository.js';

const projectController = {
    createProject: async (req, res) => {
        const { name, description } = req.body;
        const projectId = await projectRepository.create(name, description, req.user.id);

        res.status(201).json({ message: 'Project created successfully', projectId });
    },

    getMyProjects: async (req, res) => {
        const projects = await projectRepository.findAllByUserId(req.user.id);
        res.json(projects);
    },

    addMemberByTag: async (req, res) => {
        const { publicTag } = req.body;
        const projectId = req.params.id;

        const isMember = await projectRepository.isMember(projectId, req.user.id);
        if (!isMember) {
            return res.status(403).json({ message: 'Unauthorized to add members to this project' });
        }

        const userToAdd = await userRepository.findByTag(publicTag);
        if (!userToAdd) {
            return res.status(404).json({ message: 'User with this tag not found' });
        }

        const alreadyMember = await projectRepository.isMember(projectId, userToAdd.id);
        if (alreadyMember) {
            return res.status(400).json({ message: 'User is already a member of this project' });
        }

        await projectRepository.addMember(projectId, userToAdd.id);

        res.json({ message: `User ${userToAdd.username} added to the project` });
    },

    getProjectMembers: async (req, res) => {
        const projectId = req.params.id;
        const isMember = await projectRepository.isMember(projectId, req.user.id);
        if (!isMember) {
            return res.status(403).json({ message: 'Unauthorized' });
        }

        const members = await projectRepository.getMembers(projectId);
        res.json(members);
    },

    deleteProject: async (req, res) => {
        const projectId = req.params.id;
        const success = await projectRepository.delete(projectId, req.user.id);

        if (!success) {
            return res.status(403).json({ message: 'Unauthorized or project not found' });
        }

        res.json({ message: 'Project deleted successfully' });
    }
};

export default projectController;
