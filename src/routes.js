import {Router} from "express";
import UserController from "./app/controllers/UserController.js";
import SessionController from "./app/controllers/SessionController.js";
import ProductsController from "./app/controllers/ProductsController.js";
import CategoryController from "./app/controllers/CategoryController.js";
import OrdersController from "./app/controllers/OrdersController.js";
import multer from "multer";
import multerConfig from "./config/multer.cjs";
import authMiddleware from "./app/middlewares/auth.js";
import adminMiddleware from "./app/middlewares/admin.js";

const router = new Router();
const upload = multer(multerConfig);

router.post("/users", UserController.store);
router.post("/sessions", SessionController.store);

router.use(authMiddleware);
router.post("/products",adminMiddleware, upload.single("file"), ProductsController.store);
router.put("/products/:id",adminMiddleware, upload.single("file"), ProductsController.update);
router.get("/products", ProductsController.index);
router.post("/categories",adminMiddleware, upload.single("file"), CategoryController.store);
router.put("/categories/:id",adminMiddleware, upload.single("file"), CategoryController.update);
router.get("/categories",  CategoryController.index);
router.post("/orders",  OrdersController.store);
router.get("/orders", OrdersController.index);
router.put("/orders/:id",adminMiddleware, OrdersController.update);

export default router;