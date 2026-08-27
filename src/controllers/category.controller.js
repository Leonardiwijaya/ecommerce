import * as categoryService from '../services/category.service.js';
import asyncHandler from '../utils/asyncHandler.js';

export const getCategories = asyncHandler(async (req, res) => {
    const { page, limit } = req.validated.query;
    
    const categories = await categoryService.findAll(page, limit);

    res.json(categories);
});

export const getCategoryById = asyncHandler(async (req, res) => {
    const id = req.params.id;

    const category = await categoryService.findById(id);

    res.json(category);
});

export const createCategory = asyncHandler(async (req, res) => {
    const { name } = req.body;

    const category = await categoryService.create({name})

    res.status(201).json(category);
});

export const updateCategory = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const category = await categoryService.update(id, req.body);

    res.json(category);
});

export const deleteCategory = asyncHandler(async (req, res) => {
    const { id } = req.params;

    await categoryService.remove(id);


    res.sendStatus(204);
});