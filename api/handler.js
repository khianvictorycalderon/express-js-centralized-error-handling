const databaseHandler = (fn) => {
    return async (req, res, next) => {
        try {
            await fn(req, res, next);
        } catch (err) {
            next(err.statusCode ? err : new AppError(
                err.message || "Internal Server Error",
                500
            ));
        }
    };
};