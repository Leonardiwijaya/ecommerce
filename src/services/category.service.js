import NotFoundError from '../errors/NotFoundError.js';
import * as categoryRepository from '../repositories/category.repository.js';
import { getPagination, getPaginationMeta } from '../utils/pagination.js';

export const findAll = async (page, limit) => {
    const { skip, take } = getPagination(page, limit);

    const [categories, total] = await Promise.all([
        categoryRepository.findAll(skip, take),
        categoryRepository.countCategories(),
    ])

    return {
        data: categories,
        meta: getPaginationMeta(
            page,
            limit,
            total
        ),
    };
};

export const findById = async (id) => {
    const category = await categoryRepository.findById(id);

    if (!category) {
        throw new NotFoundError('Category not found');
    }

    return category;
};

export const create = (data) => {
    return categoryRepository.create(data);
};

export const update = async (id, data) => {

    const category = await categoryRepository.findById(id);

    if (!category) {
        throw new NotFoundError('Category not found');
    }

    return categoryRepository.update(id, data);
};

export const remove = async (id) => {

    const category = await categoryRepository.findById(id);

    if (!category) {
        throw new NotFoundError('Category not found');
    }

    return await categoryRepository.remove(id);
};