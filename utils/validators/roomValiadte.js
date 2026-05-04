import { check } from "express-validator";
import { validatorMiddleware } from "../../middleware/validateMidellWare.js";
import Hotel from "../../models/hotelModel.js";

export const getRoomValidate = [
    check('id').isMongoId().withMessage("Invalid Hotel Id"),
    validatorMiddleware
];

export const createValidate = [
    check('title').notEmpty().withMessage("The title is required")
    .isLength({min: 3}).withMessage("The name is too short")
    .isLength({max: 30}).withMessage("The name is too long"),

    check('price').isNumeric().withMessage("Un valid price"),
    check('hotel').notEmpty().withMessage('Room must belong to Hotel')
    .isMongoId().withMessage("Invalid Hotel Id").custom((val) => 
        Hotel.findById(val).then((hotel)=>{
            if(!hotel){
                return Promise.reject(new Error(`No Hotel for this id: ${val}`))
            }
        })
    ),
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