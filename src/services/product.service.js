import * as productRepository from '../repositories/product.repository.js';

export const findAll = () => {
    return productRepository.findAll();
};

export const findById = (id) => {

    return productRepository.findById(id);
};

export const create = (data) => {
    return productRepository.create(data);
};

export const update = async (id, data) => {

    const product = await productRepository.findById(id);

    if (!product) {
        return null;
    }

    return productRepository.update(id, data);
};

export const remove = async (id) => {

    const product = await productRepository.findById(id);

    if (!product) {
        return null;
    }

    return await productRepository.remove(id);
};