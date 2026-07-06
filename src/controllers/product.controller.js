import * as productService from '../services/product.service.js';

export const getProducts = async (req, res, next) => {
    try {
        const {
            page = 1,
            limit = 10,
            search,
            category_id,
            min_price,
            max_price,
            sort,
            order,
        } = req.query;

        const products = await productService.findAll({
            page: Number(page),
            limit: Number(limit),
            search,
            category_id: category_id,
            min_price: min_price ? Number(min_price) : undefined,
            max_price: max_price ? Number(max_price) : undefined,
            sort,
            order,
        });

        res.json(products);
    } catch (err) {
        next(err);
    }
};

export const getProductById = async (req, res, next) => {

    try {
        const id = req.params.id;

        const product = await productService.findById(id);

        res.json(product);

    } catch (err) {
        next(err)
    }
};

export const createProduct = async (req, res, next) => {

    try {
        const { name, price, stock, category_id } = req.body;

        const product = await productService.create({name, price, stock, category_id})

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        res.status(201).json(product);
        
    } catch (err) {
        next(err)
    }
};

export const updateProduct = async (req, res, next) => {
    try {

        const { id } = req.params;

        const product = await productService.update(id, req.body);

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        res.json(product);

    } catch (err) {
        next(err);
    }
};

export const deleteProduct = async (req, res, next) => {
    try {

        const { id } = req.params;

        const deleted = await productService.remove(id);

        if (!deleted) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        res.sendStatus(204);

    } catch (err) {
        next(err);
    }
};