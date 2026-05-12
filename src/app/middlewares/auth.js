
import jwt from "jsonwebtoken";
import authConfig from "../../config/auth.js";

const authMiddleware = (req, res, next) => {

    const authToken = req.headers.authorization.split(" ")[1];
    if (!authToken) {
        return res.status(401).json({ error: "Token not provided" });
    }
    next();

    try {
    jwt.verify(authToken, authConfig.secret, (error, decoded) => {
            if (error) {
                return res.status(401).json({ error: "Token invalid" });
            }
            req.userId = decoded.id;
            req.userAdmin = decoded.admin;
            req.userName = decoded.name;
        });
    } catch (erro) {
        return res.status(401).json({ error: "Token invalid" });
       
    }
    return next();
};

export default authMiddleware;