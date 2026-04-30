import express from "express";
import {getAll,creat, getById, update, deleting} from "../controllers/hotelController.js";
import { getHotelValidate } from "../utils/validators/hotelValidate.js";

const hotelRouter = express.Router();



hotelRouter.route("/")
            .get(getAll)
            .post(creat);



hotelRouter.route("/:id")
            .get(getHotelValidate,getById)
            .patch(update)
            .delete(deleting)
            


export default hotelRouter;

