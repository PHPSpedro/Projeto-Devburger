import * as Yup from "yup";
import Product from "../models/products.js";
import Category from "../models/category.js";
import { or } from "sequelize";

class OrdersController {
     async store(req, res) {
        const schema = Yup.object({
                products: Yup.array().required.of().object().shape({
                    id: Yup.number().required(),
                    quantity: Yup.number().required(),
                }), 
        });
        try{
            await schema.validateSync(req.body, { abortEarly: false,strict: true }); 
        }
        catch (err) {
            return res.status(400).json({ error: "Validation failed", details: err.errors });
        }

        const {userId, userName} = req;
        const { products } = req.body;
        const findproducts = await Product.findAll({
            where: {
                id: products.map((product) => product.id),
            }, 
            include:{ model: Category,as: "category", attributes: ["name"] },
        });
        const mapedproducts = findproducts.map((product) => {

            const quantity = products.find((p) => p.id === product.id).quantity;
            const newProduct = { 
                id: product.id,
                name: product.name,
                price: product.price, 
                url: product.url,
                category: product.category.name, 
                quantity, 
             }
              return newProduct
            });

        const order = {
            user: {
                id: userId,
                name: userName,
            },
            products:mapedproducts,
            status: "Pedido realizado"
        };

        const newOrder = await Order.create(order);

        return res.status(201).json(newOrder);
    }
    async update(req, res) {
         
        const schema = Yup.object({
                status: Yup.string().required(),
        });
        try{
            await schema.validateSync(req.body, { abortEarly: false,strict: true }); 
        }
        catch (err) {
            return res.status(400).json({ error: "Validation failed", details: err.errors });
        }      
        
        const {status} = req.body;
        const {id} = req.params;

        try {
             await order.updateOne({ _id: id }, { status } );
        } 
        catch (err) {
            return res.status(500).json({ error: "Failed to update order status", details: err.message });
        }

       

        return res.status(200).json({ message: `${status} - Order status updated successfully` });
    }
    async index(req, res) {
        const orders = await Order.find();
        return res.status(200).json(orders);
    }
}

export default new OrdersController();