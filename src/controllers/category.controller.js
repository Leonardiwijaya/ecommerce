import * as categoryService from '../services/category.service.js';

export const getCategories = async (req, res, next) => {
    try {
        const categories = await categoryService.findAll();

        res.json(categories);
    } catch (err) {
        next(err);
    }
};

export const getCategoryById = async (req, res, next) => {

    try {
        const id = req.params.id;

        const category = await categoryService.findById(id);

        if (!category) {
            return res.status(404).json({
                message: 'category not found'
            });
        }

        res.json(category);

    } catch (err) {
        next(err)
    }
};

export const createCategory = async (req, res) => {

    const { name, price, stock } = req.body;

    const category = await categoryService.create({name, price, stock})

    res.status(201).json(category);
};

export const updateCategory = async (req, res, next) => {
    try {

        const { id } = req.params;

        const category = await categoryService.update(id, req.body);

        if (!category) {
            return res.status(404).json({
                message: 'category not found'
            });
        }

        res.json(category);

    } catch (err) {
        next(err);
    }
};

export const deleteCategory = async (req, res, next) => {
    try {

        const { id } = req.params;

        const deleted = await categoryService.remove(id);

        if (!deleted) {
            return res.status(404).json({
                message: 'category not found'
            });
        }

        res.sendStatus(204);

    } catch (err) {
        next(err);
    }
};