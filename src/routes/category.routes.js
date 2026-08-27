import express from 'express';
import {
    getCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory,
} from '../controllers/category.controller.js';
import validate from '../middlewares/validate.middleware.js';
import {
    categoryQuerySchema,
    createCategorySchema,
    updateCategorychema,
    categoryParamSchema,
} from '../validators/category.validator.js'

const router = express.Router();

router.get('/', validate(categoryQuerySchema, 'query'), getCategories);
router.get('/:id', validate(categoryParamSchema, 'params'), getCategoryById);
router.post('/', validate(createCategorySchema, 'body'), createCategory);
router.put('/:id', validate(categoryParamSchema, 'params'), validate(updateCategorychema, 'body'), updateCategory);
router.delete('/:id', validate(categoryParamSchema, 'params'), deleteCategory);

export default router;