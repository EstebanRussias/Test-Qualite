import express, { Request, Response } from 'express';
const cors = require('cors');
const createProductController = require('../module/product/createProduct/createProductController');
const createOrderController = require('../module/order/createOrderUseCase');


export function buildApp() {
    const app = express();
    app.use(cors());
    app.use(express.json());

    app.get('/api/health', (req: Request, res: Response) => {
        res.send('OK');
    });

    app.use('/api', createProductController);
    app.use('/order', createOrderController)

    return app;
}
