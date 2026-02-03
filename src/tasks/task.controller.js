import Task from './task.model.js';
import { cloudinary } from '../../middlewares/file-uploader.js';

export const getTasks = async (req, res) => {
    try {
        const { page = 1, limit = 10, isActive = true } = req.query;
        const filter = { isActive };
        const tasks = await Task.find(filter)
            .limit(limit * 1).skip((page - 1) * limit).sort({ createdAt: -1 });
        const total = await Task.countDocuments(filter);
        res.status(200).json({ success: true, data: tasks, total });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

export const getTaskById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json({ success: false, message: 'Tarea no encontrada' });
        res.status(200).json({ success: true, data: task });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

export const createTask = async (req, res) => {
    try {
        const taskData = req.body;

        if (req.file) {
            const extension = req.file.path.split('.').pop();
            const filename = req.file.filename;
            const relativePath = filename.substring(filename.indexOf('tasks/'));
            taskData.image = `${relativePath}.${extension}`;
        }

        const task = new Task(taskData);
        await task.save();
        res.status(201).json({ success: true, message: 'Tarea creada', data: task });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

export const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = { ...req.body };

        if (req.file) {
            const currentTask = await Task.findById(id);
            if (currentTask && currentTask.image && currentTask.image !== 'tasks/default_task') {
                const photoWithoutExt = currentTask.image.substring(0, currentTask.image.lastIndexOf('.'));
                const publicId = `kinal_sports/${photoWithoutExt}`;
                try {
                    await cloudinary.uploader.destroy(publicId);
                } catch (err) {
                    console.error(`Error al eliminar imagen en Cloudinary: ${err.message}`);
                }
            }

            const extension = req.file.path.split('.').pop();
            const filename = req.file.filename;
            const relativePath = filename.includes('tasks/')
                ? filename.substring(filename.indexOf('tasks/'))
                : filename;
            updateData.image = `${relativePath}.${extension}`;
        }

        const task = await Task.findByIdAndUpdate(id, updateData, { new: true });
        res.status(200).json({ success: true, data: task });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

export const changeTaskStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const isActive = req.url.includes('/activate');
        const task = await Task.findByIdAndUpdate(id, { isActive }, { new: true });
        res.status(200).json({ success: true, message: `Estado actualizado` });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

export const deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);
        res.status(200).json({ success: true, message: 'Tarea eliminada físicamente' });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};