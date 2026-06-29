import * as productService from '../services/product.service.js';

export const getProducts = async (req, res, next) => {
    try {
        const products = await productService.findAll();

        res.json(products);
    } catch (err) {
        next(err);
    }
};

export const getProductById = async (req, res, next) => {

    try {
        const id = req.params.id;

        const product = await productService.findById(id);

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        res.json(product);

    } catch (err) {
        next(err)
    }
};

export const createProduct = async (req, res) => {

    const { name, price, stock } = req.body;

    const product = await productService.create({name, price, stock})

    res.status(201).json(product);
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