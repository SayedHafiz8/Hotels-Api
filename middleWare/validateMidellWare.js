import { validationResult } from "express-validator";

export const validatorMiddleware = (req, res, next) => {
    const result = validationResult(req);
    if (!result.isEmpty()) {
        return res.send({ errors: result.array() });
    }
    next();
}
// export default validatorMiddleware;