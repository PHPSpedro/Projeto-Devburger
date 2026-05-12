import * as Yup from "yup";
import bcrypt from "bcrypt";
import User from "../models/User.js";
import jwt from "jsonwebtoken";
import authConfig from "../../config/auth.js";

class SessionController {
    async store(req, res) {

        const schema = Yup.object({
            email: Yup.string().email().required(),
            password: Yup.string().min(6).required(),
        });

         const isValid = await schema.isValid(req.body, {
            strict: true,
        });
        if (!isValid) {
            return res.status(400).json({ error: "Validation failed" });
        }
         const { email, password } = req.body;

        const existUser = await User.findOne({
        where: { email},
      });

      if (!existUser) {
        return res.status(400).json({
          error: "User not found, email or password invalid",
        });
      }
      const isPasswordValid =  await bcrypt.compare(password, existUser.password_hash);
      if (!isPasswordValid) {
        return res.status(400).json({
          error: "User not found, email or password invalid",
        });
      }

        if (!isPasswordValid) {
        return res.status(400).json({
          error: "User not found, email or password invalid",
        });
      }

      const token = jwt.sign({ id: existUser.id, admin: existUser.admin, name: existUser.name }, authConfig.secret, {
        expiresIn: authConfig.expiresIn,
      });


        return res.json({
            id: existUser.id,
            name: existUser.name,
            email: existUser.email,
            admin: existUser.admin,
            token,
        });
    }
}

export default new SessionController();