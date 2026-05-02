import express from "express";
import hotelRouter from "./routes/hotelroutes.js";
import roomRouter from "./routes/roomRoutes.js";
import ApiError from "./utils/ApiError.js";
import { globalError } from "./middleWare/errorMiddleWare.js";


const app = express();
app.use(express.json());





app.use("/api/v1/hotels", hotelRouter)
app.use('/api/v1/rooms', roomRouter)

app.use( (req, res, next)=>{
    next(new ApiError(`Can't find this rout: ${req.originalUrl}`, 400));
});

app.use(globalError);


export default app;