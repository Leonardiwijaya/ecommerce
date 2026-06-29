import * as categoryRepository from '../repositories/category.repository.js';

export const findAll = () => {
    return categoryRepository.findAll();
};

export const findById = (id) => {

    return categoryRepository.findById(id);
};

export const create = (data) => {
    return categoryRepository.create(data);
};

export const update = async (id, data) => {

    const category = await categoryRepository.findById(id);

    if (!category) {
        return null;
    }

    return categoryRepository.update(id, data);
};

export const remove = async (id) => {

    const category = await categoryRepository.findById(id);

    if (!category) {
        return null;
    }

    return await categoryRepository.remove(id);
};