import { check } from "express-validator";
import {validatorMiddleware} from "../../middleware/validateMidellWare.js";


export const getHotelValidate = [
    check('id').isMongoId().withMessage("Invalid Hotel Id"),
    validatorMiddleware
];

export const createValidate = [
    check('name').isEmpty().withMessage("Hotel name is required")
    .isLength({min: 3}).withMessage("The name is too short")
    .isLength({max: 30}).withMessage("The name is too long"),

    check('cheapestPrice').isNumeric().withMessage("Un valid price"),
    check('ratings').isNumeric().isLength({min: 0}).withMessage("The min of rate is 0")
    .isLength({max: 5}).withMessage("The max of rate is 5"),
    validatorMiddleware
    
];

export const updateValidate = [
    check('id').isMongoId().withMessage("Invalid Hotel Id"),
    validatorMiddleware
];

export const deleteValidate = [
    check('id').isMongoId().withMessage("Invalid Hotel Id"),
    validatorMiddleware
];