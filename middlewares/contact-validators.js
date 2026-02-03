import { body, param } from 'express-validator';
import { checkValidators } from './check-validators.js';

export const validateCreateContact = [
    body('firstName')
        .notEmpty().withMessage('El nombre es obligatorio'),
    body('lastName')
        .notEmpty().withMessage('El apellido es obligatorio'),
    body('phoneNumber')
        .isMobilePhone().withMessage('Número de teléfono no válido'),
    body('age')
        .isInt({ min: 0, max: 120 }).withMessage('Edad no válida'),
    checkValidators
];

export const validateUpdateContact = [
    param('id').isMongoId().withMessage('ID no válido'),
    body('firstName').optional().notEmpty(),
    body('lastName').optional().notEmpty(),
    body('phoneNumber').optional().isMobilePhone().withMessage('Número no válido'),
    checkValidators
];

export const validateContactStatus = [
    param('id').isMongoId().withMessage('ID debe ser un ObjectId válido'),
    checkValidators
];

export const validateGetContactById = [
    param('id').isMongoId().withMessage('ID debe ser un ObjectId válido'),
    checkValidators
];