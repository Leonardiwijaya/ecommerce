import express from 'express';
import categoryRoutes from './routes/category.routes.js';
import productRoutes from './routes/product.routes.js';
import authRoutes from './routes/auth.routes.js';
import cartRoutes from './routes/cart.routes.js';
import orderRoutes from './routes/order.routes.js';
import paymentRoutes from './routes/payment.routes.js';
import { logger } from './middlewares/logger.middleware.js';
import { errorHandler } from './middlewares/error.middleware.js';
import prisma from './config/prisma.js';
import cors from 'cors';
import helmet from 'helmet';

const products = await prisma.product.findMany();

console.log(products); 

const app = express();

app.use(helmet());

app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
}));

app.use(express.json());
app.use(logger);

app.get('/', (req, res) => {
    res.send('E-Commerce API');
});

app.use('/auth', authRoutes);
app.use('/cart', cartRoutes);
app.use('/categories', categoryRoutes);
app.use('/orders', orderRoutes);
app.use('/payment', paymentRoutes);
app.use('/products', productRoutes);
app.use(errorHandler);


app.listen(3000, () => {
    console.log('Server running on port 3000');
});

