export const validateCreateProduct = (req, res, next) => {

    const { name, price, stock, category_id} = req.body;

    if (!name) {
        return res.status(400).json({
            message: 'Name is required'
        });
    }

    if (name.length < 3) {
        return res.status(400).json({
            message: 'Name must be at least 3 characters'
        });
    }

    if (typeof price !== 'number') {
        return res.status(400).json({
            message: 'Price must be a number'
        });
    }

    if (price < 0) {
        return res.status(400).json({
            message: 'Price cannot be negative'
        });
    }

    if (!Number.isInteger(stock)) {
        return res.status(400).json({
            message: 'Stock must be an integer'
        });
    }

    if (stock < 0) {
        return res.status(400).json({
            message: 'Stock cannot be negative'
        });
    }

    if (!category_id) {
        return res.status(400).json({
            message: "Category is required"
        });
    }

    next();
};

