import { Router } from 'express';
import {
    getContacts, getContactById, createContact,
    updateContact, changeContactStatus, deleteContact
} from './contact.controller.js';
import {
    validateCreateContact,
    validateUpdateContact,
    validateContactStatus,
    validateGetContactById
} from '../../middlewares/contact-validators.js';
import { uploadContactImage } from '../../middlewares/file-uploader.js';

const router = Router();

router.get('/', getContacts);
router.get('/:id', validateGetContactById, getContactById);

router.post(
    '/',
    uploadContactImage.single('image'),
    validateCreateContact,
    createContact
);

router.put(
    '/:id',
    uploadContactImage.single('image'),
    validateUpdateContact,
    updateContact
);

router.delete('/:id', validateContactStatus, deleteContact);
router.put('/:id/activate', validateContactStatus, changeContactStatus);
router.put('/:id/deactivate', validateContactStatus, changeContactStatus);

export default router;