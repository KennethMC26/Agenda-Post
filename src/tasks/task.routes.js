import { Router } from 'express';
import {
    getTasks, getTaskById, createTask,
    updateTask, changeTaskStatus, deleteTask
} from './task.controller.js';
import {
    validateCreateTask, validateUpdateTask,
    validateTaskStatusChange, validateGetTaskById
} from '../../middlewares/task-validators.js';
import { uploadTaskImage } from '../../middlewares/file-uploader.js';

const router = Router();

router.get('/', getTasks);
router.get('/:id', validateGetTaskById, getTaskById);

router.post(
    '/',
    uploadTaskImage.single('image'),
    validateCreateTask,
    createTask
);

router.put(
    '/:id',
    uploadTaskImage.single('image'),
    validateUpdateTask,
    updateTask
);

router.put('/:id/activate', validateTaskStatusChange, changeTaskStatus);
router.put('/:id/deactivate', validateTaskStatusChange, changeTaskStatus);
router.delete('/:id', validateTaskStatusChange, deleteTask);

export default router;