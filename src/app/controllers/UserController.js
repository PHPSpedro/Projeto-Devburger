import { v4 } from "uuid";
import User from "../models/User.js";
import * as Yup from "yup";
import bcrypt from "bcrypt"

class UserController {
  async store(req, res) {
    try {
      const schema = Yup.object({
        name: Yup.string().required(),
        email: Yup.string().email().required(),
        password: Yup.string().min(6).required(),
        admin: Yup.boolean().required(),
      });

      schema.validateSync(req.body, {
        abortEarly: false,
        strict: true,
      });

      const { name, email, password, admin } = req.body;

      const existUser = await User.findOne({
        where: { email },
      });

      if (existUser) {
        return res.status(400).json({
          error: "User already exists",
        });
      }
      const password_hash = await bcrypt.hash(password,10);

      const user = await User.create({
        id: v4(),
        name,
        email,
        password_hash,
        admin,
      });

      return res.status(201).json({
        id: user.id,
        name: user.name,
        email: user.email,
        admin: user.admin,
      });
    } catch (error) {
      console.log("ERRO COMPLETO:", error);

      return res.status(500).json({
        error: error.errors || error.message,
        detail: error.parent?.detail,
      });
    }
  }
}

export default new UserController();