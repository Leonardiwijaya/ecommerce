export default function validate(schema, target = 'body') {
    return (req, res, next) => {
        try {
            const targets = ['body', 'query', 'params'];

            if (!targets.includes(target)) {
                throw new Error(`Invalid validation target: ${target}`);
            }

            req.validated ??= {};
            req.validated[target] = schema.parse(req[target]);

            next();
        } catch (err) {
            next(err);
        }
    };
} 