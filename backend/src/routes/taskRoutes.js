import express from 'express';
import taskController from '../controllers/taskController.js';

import validate from '../middleware/validateMiddleware.js';
import { taskSchema } from '../utils/schemas.js';

const router = express.Router();

router.get('/', taskController.getTasks);
router.post('/', validate(taskSchema), taskController.createTask);
router.put('/:id', taskController.updateTaskStatus);
router.delete('/:id', taskController.deleteTask);

export default router;
