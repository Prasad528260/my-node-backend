import { ZodError } from 'zod';
import { BadRequestError } from '../core/CustomError.js';

export const ValidationSource = {
    BODY: 'body',
    HEADER: 'headers',
    QUERY: 'query',
    PARAM: 'params',
    COOKIE: 'cookies'
};

const validateRequest = (schema, source) => {
    return (req, res, next) => {
        try {
            const { success, error, data } = schema.safeParse(req[source]);
            if (!success) {
                const message = error.errors.map((err) => err.message).join(", ");
                return next(new BadRequestError(message));
            }
            if (data) {
                req[source] = { ...req[source], ...data };
            }
            next();
        } catch (error) {
            if (error instanceof ZodError) {
                const message = error.errors.map((err) => err.message).join(", ");
                return next(new BadRequestError(message));
            }
            next(error);
        }
    };
};

export default validateRequest;