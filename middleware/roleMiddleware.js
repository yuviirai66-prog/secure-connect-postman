const roleMiddleware = (requiredRole) => {
    return (req, res, next) => {

        if (!req.user) {
            return res.status(401).json({
                message: "Authentication required"
            });
        }

        if (req.user.role !== requiredRole) {
            return res.status(403).json({
                message: "Access forbidden. You don't have permission."
            });
        }

        next();
    };
};

module.exports = roleMiddleware;