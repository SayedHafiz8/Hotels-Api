import express from "express";
import {getAll,creat, getById, update, deleting} from "../controllers/hotelController.js";
import { getHotelValidate, createValidate, deleteValidate,updateValidate } from "../utils/validators/hotelValidate.js";
import roomRouter from "./roomRoutes.js";

const hotelRouter = express.Router();


// Using Nested Route
hotelRouter.use('/:hotelId/rooms', roomRouter)

hotelRouter.route("/")
            .get(getAll)
            .post(createValidate, creat);



hotelRouter.route("/:id")
            .get(getHotelValidate,getById)
            .patch(updateValidate, update)
            .delete(deleteValidate, deleting)
            


export default hotelRouter;

