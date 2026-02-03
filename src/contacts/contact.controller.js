import Contact from './contact.model.js';
import { cloudinary } from '../../middlewares/file-uploader.js';

export const getContacts = async (req, res) => {
    try {
        const { page = 1, limit = 10 } = req.query;
        const contacts = await Contact.find({ isActive: true })
            .limit(limit * 1).skip((page - 1) * limit);
        const total = await Contact.countDocuments({ isActive: true });
        res.status(200).json({ success: true, data: contacts, total });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

export const getContactById = async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);
        if (!contact) return res.status(404).json({ success: false, message: 'Contacto no encontrado' });
        res.status(200).json({ success: true, data: contact });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

export const createContact = async (req, res) => {
    try {
        const data = req.body;
        if (req.file) {
            const extension = req.file.path.split('.').pop();
            const filename = req.file.filename;
            const relativePath = filename.substring(filename.indexOf('contacts/'));
            data.photo = `${relativePath}.${extension}`;
        }
        const contact = new Contact(data);
        await contact.save();
        res.status(201).json({ success: true, data: contact });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

export const updateContact = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = { ...req.body };

        if (req.file) {
            const current = await Contact.findById(id);
            if (current?.photo && current.photo !== 'contacts/default_user') {
                const photoPath = current.photo;
                const photoWithoutExt = photoPath.substring(0, photoPath.lastIndexOf('.'));
                const publicId = `kinal_sports/${photoWithoutExt}`;
                try { await cloudinary.uploader.destroy(publicId); } catch (err) { }
            }
            const extension = req.file.path.split('.').pop();
            const filename = req.file.filename;
            updateData.photo = `${filename.substring(filename.indexOf('contacts/'))}.${extension}`;
        }

        const contact = await Contact.findByIdAndUpdate(id, updateData, { new: true });
        if (!contact) return res.status(404).json({ success: false, message: 'Contacto no encontrado' });
        res.status(200).json({ success: true, data: contact });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

export const changeContactStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const isActive = req.url.includes('/activate');
        const action = isActive ? 'activado' : 'desactivado';
        const contact = await Contact.findByIdAndUpdate(id, { isActive }, { new: true });
        if (!contact) return res.status(404).json({ success: false, message: 'Contacto no encontrado' });
        res.status(200).json({ success: true, message: `Contacto ${action} exitosamente` });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

export const deleteContact = async (req, res) => {
    try {
        const contact = await Contact.findByIdAndDelete(req.params.id);
        if (!contact) return res.status(404).json({ success: false, message: 'Contacto no encontrado' });
        res.status(200).json({ success: true, message: 'Eliminado físicamente' });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};