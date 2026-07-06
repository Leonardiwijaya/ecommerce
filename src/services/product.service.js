import * as productRepository from '../repositories/product.repository.js';
import * as categoryRepository from '../repositories/category.repository.js';
import NotFoundError from '../errors/NotFoundError.js';

export const findAll = async ({
        page, 
        limit, 
        search,
        category_id,
        min_price,
        max_price,
        sort,
        order,
    }) => {
    const { products, total } = await productRepository.findAll({
        page, 
        limit, 
        search,
        category_id,
        min_price,
        max_price,
        sort,
        order,
    });

    const lastPage = Math.ceil(total / limit);

    return {
        data: products,
        meta: {
            page,
            limit,
            total,
            last_page: lastPage,
            has_next_page: page < lastPage,
            has_prev_page: page > 1,
        },
    };
};

export const findById = async (id) => {
    const product = await productRepository.findById(id);

    if (!product) {
        throw new NotFoundError('Product not found');
    }

    return product;
};

export const create = async (data) => {
    const category = await categoryRepository.findById(data.category_id);

    if (!category) {
        throw new NotFoundError('Category not found');
    }

    return productRepository.create(data);
};

export const update = async (id, data) => {

    const product = await productRepository.findById(id);

    if (!product) {
        throw new NotFoundError('Product not found');
    }

    return productRepository.update(id, data);
};

export const remove = async (id) => {

    const product = await productRepository.findById(id);

    if (!product) {
        throw new NotFoundError('Product not found');
    }

    return productRepository.remove(id);
};