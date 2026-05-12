import { Sequelize } from 'sequelize';
import databaseConfig from '../config/database.cjs';
import User from '../app/models/User.js';
import Product from '../app/models/products.js';
import Category from '../app/models/category.js';
import mongoose from 'mongoose';

const models = [User, Product, Category];

class Database {
    constructor() {
        this.init();
        this.mongo();
    }

    init() {
    this.connection = new Sequelize(databaseConfig);
    models.map((model) => model.init(this.connection)).map((model) => model.associate && model.associate(this.connection.models));
    }
    mongo() {   
        this.mongoConnection = mongoose.connect('mongodb://localhost:27017/devburger', );
    }
}

export default new Database();

