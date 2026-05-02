import express from "express";
import { create, deleting, getAll, getById, update, setHotelIdToBody } from "../controllers/roomController.js";
import { getRoomValidate, createValidate, deleteValidate, updateValidate } from "../utils/validators/roomValiadte.js";

// (mergeParams) using for access parameters on other routers
const roomRouter = express.Router({mergeParams: true});

roomRouter.route('/')
            .get(getAll)
            .post(setHotelIdToBody, createValidate, create)



roomRouter.route('/:id')
            .get(getRoomValidate, getById)
            .patch(updateValidate, update)
            .delete(deleteValidate, deleting)

export default roomRouter;