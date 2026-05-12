const databaseHandler = (fn) => {
    return async (req, res, next) => {
        try {
            await fn(req, res, next);
        } catch (err) {

            // Normalize ANY error into a safe format
            const normalizedError = {
                message: err?.message || "Internal Server Error",
                statusCode: err?.statusCode || 500
            };

            next(normalizedError);
        }
    };
};