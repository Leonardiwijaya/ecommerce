import * as productService from '../services/product.service.js';
import asyncHandler from '../utils/asyncHandler.js';

export const getProducts = asyncHandler(async (req, res) => {
    const {
        page = 1,
        limit = 10,
        search,
        category_id,
        min_price,
        max_price,
        sort,
        order,
    } = req.validated.query;

    const products = await productService.findAll({
        page: Number(page),
        limit: Number(limit),
        search,
        category_id,
        min_price: min_price ? Number(min_price) : undefined,
        max_price: max_price ? Number(max_price) : undefined,
        sort,
        order,
    });

    res.json(products);
});

export const getProductById = asyncHandler(async (req, res) => {
    
    const product = await productService.findById(req.validated.params.id);

    res.json(product);
});

export const createProduct = asyncHandler(async (req, res) => {

    const { name, price, stock, category_id } = req.validated.body;

    const product = await productService.create({
        name, 
        price, 
        stock, 
        category_id
    })

    res.status(201).json(product);
});

export const updateProduct = asyncHandler(async (req, res) => {
    
    const { id } = req.validated.params;

    const product = await productService.update(id, req.validated.body);

    res.json(product);
});

export const deleteProduct = asyncHandler(async (req, res) => {
    const { id } = req.validated.params;

    await productService.remove(id);

    res.sendStatus(204);
});