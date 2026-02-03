'use strict';

import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: [true, 'El nombre es requerido'],
        trim: true
    },
    lastName: {
        type: String,
        required: [true, 'El apellido es requerido'],
        trim: true
    },
    phoneNumber: {
        type: String,
        required: [true, 'El número de teléfono es requerido'],
        unique: true,
        trim: true
    },
    age: {
        type: Number,
        required: [true, 'La edad es requerida'],
        min: [0, 'La edad no puede ser negativa']
    },
    photo: {
        type: String,
        default: 'contacts/default_user'
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

export default mongoose.model('Contact', contactSchema);