import express from 'express';
import routes from './routes.js';
import uploadPath from './config/filerouter.cjs';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/product-file', uploadPath);
app.use('/category-file', uploadPath);
app.use(routes);

export default app;