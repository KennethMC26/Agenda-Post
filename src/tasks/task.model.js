'use strict';

import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    taskName: {
        type: String,
        required: [true, 'El nombre de la tarea es requerido'],
        trim: true,
        maxLength: [100, 'El nombre no puede exceder los 100 caracteres']
    },
    status: {
        type: String,
        enum: {
            values: ['PENDIENTE', 'EN_PROGRESO', 'COMPLETADA', 'CANCELADA'],
            message: 'Estado de tarea no válido'
        },
        default: 'PENDIENTE'
    },
    startDate: { type: Date, required: [true, 'La fecha de inicio es requerida'] },
    endDate: { type: Date, required: [true, 'La fecha de fin es requerida'] },
    description: { type: String, trim: true, maxLength: [500] },
    image: {
        type: String,
        default: 'tasks/default_task'
    },
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model('Task', taskSchema);