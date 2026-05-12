
const adminMiddleware = (req, res, next) => {

    const isUserAdmin = req.userAdmin;
    if (!isUserAdmin) {
        return res.status(401).json({ error: "Access denied" });
    }
    return next();
};

export default adminMiddleware;