export const validate = (schema, location = "body") => (req, res, next) => {
    const result = schema.safeParse(req[location]);

    if (!result.success) {
        const messages = result.error.issues.map((issue) => issue.message);
        return res.status(400).json({ error: messages.join(". ") });
    }

    req[location] = result.data;
    next();
};
