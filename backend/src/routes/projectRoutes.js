import express from 'express';
import projectController from '../controllers/projectController.js';

import validate from '../middleware/validateMiddleware.js';
import { projectSchema, addMemberSchema } from '../utils/schemas.js';

const router = express.Router();

router.post('/', validate(projectSchema), projectController.createProject);
router.get('/', projectController.getMyProjects);
router.post('/:id/members', validate(addMemberSchema), projectController.addMemberByTag);
router.get('/:id/members', projectController.getProjectMembers);
router.delete('/:id', projectController.deleteProject);

export default router;
