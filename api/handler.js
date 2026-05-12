const databaseHandler = (fn) => {
    return async (req, res, next) => {
        try {
            await fn(req, res, next);
        } catch (err) {
            const error = new Error(err?.message || "Internal Server Error");
            error.statusCode = err?.statusCode || 500;
            next(error);
        }
    };
};

module.exports = databaseHandler;