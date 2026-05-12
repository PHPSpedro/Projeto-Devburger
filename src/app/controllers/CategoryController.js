import * as Yup from "yup";
import Category from "../models/category.js";

class CategoryController {
    async store(req, res) {
        const schema = Yup.object({
            name: Yup.string().required(),
        });
        try{
            await schema.validateSync(req.body, { abortEarly: false,}); 
        }
        catch (err) {
            return res.status(400).json({ error: "Validation failed", details: err.errors });
        }

        const { name } = req.body;
        const { filename } = req.file;
        const categoryExists = await Category.findOne({ where: { name } });
        if (categoryExists) {
            return res.status(400).json({ error: "Category already exists" });
        }
        const newCategory = await Category.create({
             name,
             path : filename
        });


        return res.status(201).json({newCategory, message: "Category created successfully" });
    }


      async update(req, res) {
        const schema = Yup.object({
            name: Yup.string(),
        });
        try{
            await schema.validateSync(req.body, { abortEarly: false,}); 
        }
        catch (err) {
            return res.status(400).json({ error: "Validation failed", details: err.errors });
        }

        const { name } = req.body;
        let path
        if(req.file){   
            const { filename } = req.file;
            path = filename;
        }
        
        const categoryExists = await Category.findOne({ where: { name } });
        if (categoryExists) {
            return res.status(400).json({ error: "Category already exists" });
        }
       await Category.update({
             name,
             path
        }, {
            where: { id: req.params.id }
        });


        return res.status(201).json({ message: "Category updated successfully" });
    }


    async index(req, res) {
        const categories = await Category.findAll();
        return res.status(200).json(categories);
    }
}

export default new CategoryController();