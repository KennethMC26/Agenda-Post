import { body, param } from 'express-validator';
import { checkValidators } from './check-validators.js';

export const validateCreateTask = [
    body('taskName')
        .trim()
        .notEmpty().withMessage('El nombre de la tarea es requerido')
        .isLength({ max: 100 }).withMessage('El nombre no puede exceder 100 caracteres'),
    body('status')
        .optional()
        .isIn(['PENDIENTE', 'EN_PROGRESO', 'COMPLETADA', 'CANCELADA'])
        .withMessage('Estado no válido'),
    body('startDate')
        .notEmpty().withMessage('La fecha de inicio es requerida')
        .isISO8601().withMessage('Formato de fecha de inicio inválido (YYYY-MM-DD)'),
    body('endDate')
        .notEmpty().withMessage('La fecha de fin es requerida')
        .isISO8601().withMessage('Formato de fecha de fin inválido (YYYY-MM-DD)'),
    checkValidators
];

export const validateUpdateTask = [
    param('id').isMongoId().withMessage('ID de tarea no válido'),
    body('taskName').optional().trim(),
    body('status').optional().isIn(['PENDIENTE', 'EN_PROGRESO', 'COMPLETADA', 'CANCELADA']),
    checkValidators
];

export const validateGetTaskById = [
    param('id').isMongoId().withMessage('ID debe ser un ObjectId válido'),
    checkValidators
];

export const validateTaskStatusChange = [
    param('id').isMongoId().withMessage('ID de tarea no válido'),
    checkValidators
];